
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import service from "../Appwrite/appwriteConfig";
import { Button, Container } from "../Components/index";
import parse from "html-react-parser";
import { useSelector } from "react-redux";

export default function Post() {
    const [post, setPost] = useState(null);
    const { slug } = useParams();
    const navigate = useNavigate();

    const userData = useSelector((state) => state.auth.user);

    // Prevent duplicate counting during the same page visit.
    const countedPostRef = useRef(null);

    const isAuthor = post && userData
        ? post.userId === userData.$id
        : false;

    useEffect(() => {
        let cancelled = false;

        const fetchPost = async () => {
            try {
                if (!slug) {
                    navigate("/");
                    return;
                }

                const fetchedPost = await service.getPost(slug);

                if (!fetchedPost) {
                    if (!cancelled) navigate("/");
                    return;
                }

                if (cancelled) return;

                setPost(fetchedPost);

                // Only count visits from authenticated non-authors.
                const isDifferentUser =
                    userData?.$id &&
                    userData.$id !== fetchedPost.userId;

                if (
                    isDifferentUser &&
                    countedPostRef.current !== slug
                ) {
                    // Mark this visit before making the update request.
                    countedPostRef.current = slug;

                    const updatedPost = await service.incrementPostViews(
                        slug,
                        fetchedPost.views
                    );

                    if (!cancelled && updatedPost) {
                        setPost(updatedPost);
                    }
                }

            } catch (error) {
                console.error("Error loading post:", error);
            }
        };

        fetchPost();

        return () => {
            cancelled = true;
        };
    }, [slug, navigate, userData?.$id]);

    const deletePost = () => {
        service.deletePost(post.$id).then((status) => {
            if (status) {
                if (post.featuredImage) {
                    service.deleteFile(post.featuredImage);
                }
                navigate("/");
            }
        });
    };

    return post ? (
        <div className="w-full min-h-screen bg-white py-6 sm:py-10">
            <Container>

                {/* Featured Image */}
                <div className="w-full mb-8 relative">
                    <div className="w-full max-w-md aspect-square mx-auto flex items-center justify-center overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-3 shadow-sm">

                        {post.featuredImage ? (
                            <img
                                src={service.getFileView(post.featuredImage).toString()}
                                alt={post.title}
                                className="w-full h-full object-contain rounded-xl"
                            />
                        ) : (
                            <div className="text-gray-400">
                                No featured image available
                            </div>
                        )}

                    </div>

                    {/* Author Actions */}
                    {isAuthor && (
                        <div className="absolute top-4 right-4 flex gap-2">
                            <Link to={`/edit-post/${post.$id}`}>
                                <Button bgColor="bg-teal-600">
                                    Edit
                                </Button>
                            </Link>

                            <Button
                                bgColor="bg-red-500"
                                onClick={deletePost}
                            >
                                Delete
                            </Button>
                        </div>
                    )}
                </div>

                {/* Post Title and Views */}
                <article className="max-w-4xl mx-auto">

                    <div className="mb-8 pb-6 border-b border-gray-200">
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 leading-tight">
                            {post.title}
                        </h1>

                        <p className="text-sm text-gray-500 mt-3">
                            {post.views ?? 0} {post.views === 1 ? "view" : "views"}
                        </p>
                    </div>

                    {/* Post Content */}
                    <div className="
                        text-gray-800
                        text-base sm:text-lg
                        leading-8
                        [&_p]:mb-5
                        [&_h1]:text-3xl
                        [&_h1]:font-bold
                        [&_h1]:text-gray-900
                        [&_h1]:mb-5
                        [&_h2]:text-2xl
                        [&_h2]:font-bold
                        [&_h2]:text-gray-900
                        [&_h2]:mb-4
                        [&_h3]:text-xl
                        [&_h3]:font-semibold
                        [&_h3]:text-gray-900
                        [&_h3]:mb-3
                        [&_a]:text-teal-600
                        [&_a]:underline
                        [&_ul]:list-disc
                        [&_ul]:pl-6
                        [&_ol]:list-decimal
                        [&_ol]:pl-6
                        [&_li]:mb-2
                        [&_blockquote]:border-l-4
                        [&_blockquote]:border-teal-500
                        [&_blockquote]:pl-4
                        [&_blockquote]:italic
                        [&_blockquote]:text-gray-600
                        [&_strong]:font-bold
                    ">
                        {parse(post.content)}
                    </div>

                </article>

            </Container>
        </div>
    ) : (
        <div className="min-h-screen bg-white flex items-center justify-center text-gray-500">
            Loading post...
        </div>
    );
}

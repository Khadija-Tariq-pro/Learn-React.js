
import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Query } from 'appwrite'
import service from '../Appwrite/appwriteConfig'
import { Container } from '../Components/index'
import PostCard from '../Components/PostCards'
import { Link } from 'react-router-dom'

function Home() {
    const [latestPosts, setLatestPosts] = useState([])
    const [myPosts, setMyPosts] = useState([])
    const [loading, setLoading] = useState(true)

    const authStatus = useSelector((state) => state.auth.status)
    const userData = useSelector((state) => state.auth.user)

    // Convert Appwrite fields into the format PostCard expects
    const formatPosts = (documents) => {
        return documents.map((post) => ({
            ...post,
            title: post.Title,
            content: post.Content,
            featuredImage: post.FeaturedImage,
            userId: post.UserId,
            status: post.Status,
            views: post.views ?? 0
        }))
    }

    useEffect(() => {
        const fetchPosts = async () => {
            setLoading(true)

            try {
                // Fetch the four newest published posts from all users
                const latestResponse = await service.getPosts([
                    Query.equal('Status', true),
                    Query.orderDesc('$createdAt'),
                    Query.limit(4)
                ])

                if (latestResponse) {
                    setLatestPosts(formatPosts(latestResponse.documents))
                }

                // Fetch only the logged-in user's posts
                if (userData?.$id) {
                    const myPostsResponse = await service.getPosts([
                        Query.equal('UserId', userData.$id)
                    ])

                    if (myPostsResponse) {
                        setMyPosts(formatPosts(myPostsResponse.documents))
                    }
                } else {
                    setMyPosts([])
                }

            } catch (error) {
                console.error('Error fetching homepage posts:', error)
            } finally {
                setLoading(false)
            }
        }

        if (authStatus) {
            fetchPosts()
        } else {
            setLatestPosts([])
            setMyPosts([])
            setLoading(false)
        }

    }, [authStatus, userData?.$id])

    // Loading State
    if (loading) {
        return (
            <div className="min-h-screen bg-white text-gray-600 text-center py-10">
                Loading posts...
            </div>
        )
    }

    // User is not logged in
    if (!authStatus) {
        return (
            <div className="w-full min-h-[calc(100vh-6rem)] bg-white flex items-center justify-center text-center px-4 py-10">
                <Container>
                    <h1 className="text-3xl font-bold text-gray-900">
                        Welcome to Blogsy!
                    </h1>

                    <p className="text-gray-600 mt-3">
                        Login to explore and read amazing posts.
                    </p>

                    <Link
                        to="/login"
                        className="inline-block mt-6 px-7 py-3 rounded-full bg-teal-500 text-white font-semibold hover:bg-teal-600 transition"
                    >
                        Login Now
                    </Link>
                </Container>
            </div>
        )
    }

    // Logged-in user homepage
    return (
        <div className="w-full min-h-screen bg-white py-8">
            <Container>

                {/* Section 1: Latest Posts */}
                <section className="mb-12">

                    <h1 className="text-3xl font-bold text-gray-900 mb-6">
                        Latest Posts
                    </h1>

                    {latestPosts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {latestPosts.map((post) => (
                                <PostCard
                                    key={post.$id}
                                    {...post}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-500 py-6">
                            No published posts available yet.
                        </p>
                    )}

                </section>

                {/* Section 2: My Posts */}
                <section className="mb-10">

                    <h1 className="text-3xl font-bold text-gray-900 mb-6">
                        My Posts
                    </h1>

                    {myPosts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {myPosts.map((post) => (
                                <PostCard
                                    key={post.$id}
                                    {...post}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="text-gray-500 py-6">
                            <p>You haven't created any posts yet.</p>

                            <Link
                                to="/add-post"
                                className="inline-block mt-4 px-6 py-2 rounded-full bg-teal-500 text-white font-semibold hover:bg-teal-600 transition"
                            >
                                Create Your First Post
                            </Link>
                        </div>
                    )}

                </section>

                {/* View All Posts */}
                <div className="text-center mt-10">
                    <Link
                        to="/all-posts"
                        className="inline-block px-8 py-3 rounded-full bg-gray-900 text-white font-semibold hover:bg-teal-600 transition duration-200"
                    >
                        View All Posts →
                    </Link>
                </div>

            </Container>
        </div>
    )
}

export default Home

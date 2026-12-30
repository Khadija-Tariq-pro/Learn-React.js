
import { useState, useEffect } from 'react'
import service from '../Appwrite/appwriteConfig'
import { Container } from '../Components/index'
import PostCard from '../Components/PostCards'

function AllPages() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await service.getPosts()

                if (response) {
                    const formattedPosts = response.documents.map((post) => ({
                        ...post,
                        title: post.Title,
                        content: post.Content,
                        featuredImage: post.FeaturedImage,
                        userId: post.UserId,
                        status: post.Status
                    }))

                    setPosts(formattedPosts)
                }
            } catch (error) {
                console.error("Error fetching posts:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchPosts()
    }, [])

    return (
        <div className="w-full min-h-screen bg-white pt-4 pb-10">
            <Container>

                {/* Page Heading */}
                <div className="mb-10 text-center">
                    <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                        All Posts
                    </h1>
                    <p className="mt-3 text-gray-500 text-sm sm:text-base">
                        Explore all the latest stories and articles.
                    </p>
                    <div className="mb-7 text-center"></div>
                </div>

                {/* Loading State */}
                {loading ? (
                    <p className="text-center text-gray-500 py-16">
                        Loading posts...
                    </p>
                ) : posts.length > 0 ? (

                    /* Posts Grid */
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                        {posts.map((post) => (
                            <PostCard
                                key={post.$id}
                                {...post}
                            />
                        ))}
                    </div>

                ) : (
                    <div className="text-center py-16">
                        <p className="text-gray-500 text-lg">
                            No posts available yet.
                        </p>
                    </div>
                )}

            </Container>
        </div>
    )
}

export default AllPages

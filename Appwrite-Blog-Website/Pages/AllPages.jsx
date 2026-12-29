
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
                const response = await service.getPosts([])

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

    if (loading) {
        return (
            <div className="text-white text-center py-10">
                Loading posts...
            </div>
        )
    }

    return (
        <div className="w-full py-8">
            <Container>
                {posts.length > 0 ? (
                    <div className="flex flex-wrap">
                        {posts.map((post) => (
                            <div
                                key={post.$id}
                                className="p-2 w-full sm:w-1/2 lg:w-1/4"
                            >
                                <PostCard {...post} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-gray-400 py-10">
                        No posts available yet.
                    </p>
                )}
            </Container>
        </div>
    )
}

export default AllPages

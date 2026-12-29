
import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import service from '../Appwrite/appwriteConfig'
import { Container } from '../Components/index'
import PostCard from '../Components/PostCards'
import { Link } from 'react-router-dom'

function Home() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)

    const authStatus = useSelector((state) => state.auth.status)

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await service.getPosts()

                if (response) {
                    setPosts(response.documents)
                }
            } catch (error) {
                console.error("Error fetching posts:", error)
            } finally {
                setLoading(false)
            }
        }

        fetchPosts()
    }, [])

    // Loading State
    if (loading) {
        return (
            <div className="text-white text-center py-10">
                Loading posts...
            </div>
        )
    }

    // User is not logged in
    if (!authStatus) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <h1 className="text-2xl font-bold text-white hover:text-teal-400 transition-colors duration-200">
                        Login to read posts
                    </h1>

                    <Link
                        to="/login"
                        className="inline-block mt-4 px-6 py-2 rounded-full bg-teal-500 text-white hover:bg-teal-600 transition"
                    >
                        Login Now
                    </Link>
                </Container>
            </div>
        )
    }

    // User is logged in but no posts exist
    if (posts.length === 0) {
        return (
            <div className="w-full py-8 text-center">
                <Container>
                    <h1 className="text-2xl font-bold text-white">
                        No posts available yet.
                    </h1>
                    <p className="text-gray-400 mt-2">
                        Be the first to publish something!
                    </p>
                </Container>
            </div>
        )
    }

    // Display posts
    return (
        <div className="w-full py-8">
            <Container>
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
            </Container>
        </div>
    )
}

export default Home

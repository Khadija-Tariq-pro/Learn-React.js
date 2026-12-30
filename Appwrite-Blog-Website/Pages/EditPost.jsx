
import React, { useState, useEffect } from 'react'
import service from '../Appwrite/appwriteConfig'
import { Container, Postform } from '../Components/index'
import { useParams, useNavigate } from 'react-router-dom'

function EditPost() {
    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)

    const { slug } = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        const fetchPost = async () => {
            try {
                if (!slug) {
                    navigate('/')
                    return
                }

                const response = await service.getPost(slug)

                if (response) {
                    const formattedPost = {
                        ...response,
                        title: response.Title ?? response.title,
                        slug: response.$id,
                        content: response.Content ?? response.content,
                        featuredImage: response.FeaturedImage ?? response.featuredImage,
                        userId: response.UserId ?? response.userId,
                        status:
                            (response.Status ?? response.status) === true ||
                            (response.Status ?? response.status) === 'active'
                                ? 'active'
                                : 'inactive'
                    }

                    setPost(formattedPost)
                } else {
                    navigate('/')
                }

            } catch (error) {
                console.error('Error fetching post for editing:', error)
                navigate('/')
            } finally {
                setLoading(false)
            }
        }

        fetchPost()
    }, [slug, navigate])

    if (loading) {
        return (
            <div className="min-h-screen bg-[#090a0c] flex justify-center items-center text-gray-300">
                Loading post...
            </div>
        )
    }

    return post ? (
        <div className="w-full min-h-screen bg-[#090a0c] py-8 text-white">
            <Container>

                <h1 className="text-3xl font-bold text-white mb-8">
                    Edit Your Post
                </h1>

                <Postform post={post} />

            </Container>
        </div>
    ) : null
}

export default EditPost

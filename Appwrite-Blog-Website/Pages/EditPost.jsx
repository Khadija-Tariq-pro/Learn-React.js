import React, {useState, useEffect} from 'react'
import service from '../Appwrite/appwriteConfig'
import {Container, PostForm} from '../components'
import { useParams, useNavigate } from 'react-router-dom'

function editPost() {
 const [post, setPosts] = useState(null)
    const {slug} = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (slug) {
            service.getPost(slug).then((post) => {
                if (post) {
                    setPosts(post)
                }
            })
        } else {
            navigate('/')
        }
    }, [slug, navigate])
  return post ? (
    <div className='py-8'>
        <Container>
            <PostForm post={post} />
        </Container>
    </div>
  ) : null
}

export default editPost

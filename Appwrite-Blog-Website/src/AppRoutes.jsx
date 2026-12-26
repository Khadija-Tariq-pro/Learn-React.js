import { Routes, Route } from 'react-router-dom'
import App from './App'

import home from '../Pages/Home'
import login from '../Pages/Login'
import signup from '../Pages/Signup'
import allPages from '../Pages/AllPages'
import addPost from '../Pages/AddPost'
import editPost from '../Pages/EditPost'

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<App />}>

                <Route index element={<home />} />

                <Route
                    path="login"
                    element={
                        <AuthLayout authentication={false}>
                            <login />
                        </AuthLayout>
                    }
                />

                <Route
                    path="signup"
                    element={
                        <AuthLayout authentication={false}>
                            <signup />
                        </AuthLayout>
                    }
                />

                <Route path="all-posts" element={<allPages />} />

                <Route
                    path="add-post"
                    element={
                        <AuthLayout authentication>
                            <addPost />
                        </AuthLayout>
                    }
                />

                <Route
                    path="edit-post/:slug"
                    element={
                        <AuthLayout authentication>
                            <editPost />
                        </AuthLayout>
                    }
                />

                <Route path="post/:slug" element={<Post />} />

            </Route>
        </Routes>
    )
}
export default AppRoutes
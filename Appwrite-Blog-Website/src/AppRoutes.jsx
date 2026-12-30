import { Routes, Route } from 'react-router-dom'
import App from './App'
import Protected from '../Components/AuthLayout'

import Home from '../Pages/Home'
import Login from '../Pages/Login'
import Signup from '../Pages/Signup'
import AllPages from '../Pages/AllPages'
import AddPost from '../Pages/AddPost'
import EditPost from '../Pages/EditPost'
import Post from '../Pages/Post'

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<App />}>

                <Route index element={<Home />} />

                <Route
                    path="/login"
                    element={
                        <Protected authenticated={false}>
                            <Login />
                        </Protected>
                    }
                />

                <Route
                    path="/signup"
                    element={
                        <Protected authenticated={false}>
                            <Signup />
                        </Protected>
                    }
                />

                <Route path="/all-posts" element={
                    <Protected authenticated>
                    <AllPages />
                    </Protected>
                    } />

                <Route
                    path="/add-post"
                    element={
                        <Protected authenticated={true}>
                            <AddPost />
                        </Protected>
                    }
                />

                <Route
                    path="/edit-post/:slug"
                    element={
                        <Protected authenticated={true}>
                            <EditPost />
                        </Protected>
                    }
                />

                <Route path="post/:slug" element={<Post />} />

            </Route>
        </Routes>
    )
}
export default AppRoutes
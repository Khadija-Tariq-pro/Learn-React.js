import React from 'react'
import {useDispatch} from 'react-redux';
import authservice from '/Appwrite/auth.js';
import {logout} from "/Store/Authslice.js";

function LogoutBtn() {
    const dispatch = useDispatch();
    const logoutHandler = async () => {
        try {
            await authservice.logout();
            dispatch(logout());
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    return (
        <div>
            <button onClick={logoutHandler}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#090a0c] text-white text-sm font-medium hover:bg-teal-600 transition-all duration-300 cursor-pointer">
                Logout
            </button>
        </div>
    )
}

export default LogoutBtn

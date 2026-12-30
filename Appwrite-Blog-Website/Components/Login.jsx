
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login as LoginUser } from '../Store/Authslice'
import { useDispatch } from 'react-redux'
import { Button, Input } from './index.js'
import authservice from '../Appwrite/auth.js'
import { useForm } from 'react-hook-form'

const Login = () => {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm()

    const [error, setError] = useState('')

    const loginHandler = async (data) => {
        console.log("Login form data:", data)
        setError('')

        try {
            const session = await authservice.login(data)

            if (session) {
                const userData = await authservice.getCurrentUser()

                if (userData) {
                    dispatch(LoginUser(userData))
                    navigate('/')
                }
            }
        }
        catch (error) {
            setError(error.message)
        }
    }

    return (

        <div className="flex items-center justify-center w-full min-h-screen bg-[#090a0c] px-4 py-10">

            <div className="mx-auto w-full max-w-lg bg-[#111315] rounded-2xl p-8 sm:p-10 border border-gray-800 shadow-xl">

                {/* Heading */}
                <h2 className="text-center text-2xl font-serif font-bold text-white leading-tight">
                    Login to your account
                </h2>

                <p className="mt-3 text-center text-sm text-gray-400">
                    Don't have an account?&nbsp;

                    <Link
                        to="/signup"
                        className="font-semibold text-teal-400 hover:text-teal-300 transition-colors duration-200 hover:underline"
                    >
                        Sign Up
                    </Link>
                </p>

                {/* Error Message */}
                {error && (
                    <p className="text-red-400 mt-6 text-center text-sm bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                        {error}
                    </p>
                )}

                {/* Sign In Form */}
                <form onSubmit={handleSubmit(loginHandler)} className="mt-8">

                    <div className="space-y-5">

                        <div>
                            <Input
                                label="Email"
                                placeholder="Enter your email"
                                type="email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: "Please enter a valid email address"
                                    }
                                })}
                            />

                            {errors.email && (
                                <p className="text-red-400 text-sm mt-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <Input
                                label="Password"
                                type="password"
                                placeholder="Enter your password"
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 8,
                                        message: "Password must be at least 8 characters long"
                                    }
                                })}
                            />

                            {errors.password && (
                                <p className="text-red-400 text-sm mt-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            className="w-full"
                        >
                            Login
                        </Button>

                    </div>
                </form>

            </div>
        </div>
    )
}

export default Login

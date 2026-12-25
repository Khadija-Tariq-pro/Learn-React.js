
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { login as LoginUser } from '../Store/Authslice'
import { Button } from './index'
import { Input } from './Input.jsx'
import authservice from '../Appwrite/auth.js'
import { useForm } from 'react-hook-form'

const Signup = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { register, handleSubmit } = useForm()
    const [error, setError] = useState('')

    const signupHandler = async (data) => {
        setError('')

        try {
            const userAccount = await authservice.createAccount(data)

            if (userAccount) {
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
                    Create your account
                </h2>

                <p className="mt-3 text-center text-sm text-gray-400">
                    Already have an account?&nbsp;

                    <Link
                        to="/login"
                        className="font-semibold text-teal-400 hover:text-teal-300 transition-colors duration-200 hover:underline"
                    >
                        Sign In
                    </Link>
                </p>

                {/* Error Message */}
                {error && (
                    <p className="text-red-400 mt-6 text-center text-sm bg-red-500/10 border border-red-500/20 rounded-lg p-3">
                        {error}
                    </p>
                )}

                {/* Sign Up Form */}
                <form onSubmit={handleSubmit(signupHandler)} className="mt-8">

                    <div className="space-y-5">

                        <Input
                            label="Full Name"
                            placeholder="Enter your full name"
                            type="text"
                            {...register("name", {
                                required: true,
                                }
                            )}
                        />

                        <Input
                            label="Email"
                            placeholder="Enter your email"
                            type="email"
                            {...register("email", {
                                required: "Email is required",
                                validate: {
                                    matchPattern: (value) =>
                                        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
                                        "Please enter a valid email address",
                                }
                            })}
                        />

                        <Input
                            label="Password"
                            type="password"
                            placeholder="Create a password"
                            {...register("password", {
                                required: "Password is required",
                                minLength: {
                                    value: 8,
                                    message: "Password must be at least 8 characters long"
                                }
                            })}
                        />

                        <Button
                            type="submit"
                            className="w-full"
                        >
                            Create Account
                        </Button>

                    </div>
                </form>

            </div>
        </div>
    )
}

export default Signup

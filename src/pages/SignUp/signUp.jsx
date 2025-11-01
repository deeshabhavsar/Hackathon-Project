import React from 'react'
import { Link } from 'react-router-dom' 
import GoogleSigninComp from '../../Components/GoogleSignIn/googleSigninComp'

const SignUpPage = () => {
    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-50 px-4">
            {/* Card */}
            <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">

                {/* Headline */}
                <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-6">
                    Make the most of your professional life
                </h1>

                {/* Form */}
                <form className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Full Name"
                        className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {/* Register Button */}
                    <button
                        type="submit"
                        className="bg-blue-700 text-white py-2 rounded-md font-medium hover:bg-blue-800 transition"
                    >
                        Register
                    </button>

                    {/* Or sign in with Google */}
                    <div>
                        <GoogleSigninComp />
                    </div>
                </form>
            </div>

            {/* Footer text */}
            <Link to="/signin" className="text-gray-700 mt-4 text-center w-full max-w-md">
                Already on LinkedIn?{" "}
                <span className="text-blue-700 font-medium cursor-pointer hover:underline">
                    Sign in
                </span>
            </Link>
        </div>
    );
};

export default SignUpPage;

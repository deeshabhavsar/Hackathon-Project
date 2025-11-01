import React from 'react'
import GoogleSigninComp from '../../Components/GoogleSignIn/googleSigninComp'  
import { Link } from 'react-router-dom'   //importing Link for navigation between sign in and sign up pages

const LandingPage = () => {
    return (
        <div className='my-4 py-[50px] md:pl-[120px] md:flex justify-between'>
            <div className="md:w-[40%]">
                {/* Welcome Text — slightly left */}
                <h1 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-8 w-full max-w-sm text-left">
                    Welcome to your Professional Community
                </h1>

                {/* Sign-in Buttons — centered */}
                <div className="flex flex-col gap-4 w-full max-w-sm items-center">
                    <div>
                        <GoogleSigninComp />
                    </div>

                    <Link to="/signin" className="w-full bg-blue-700 text-white rounded-md py-2 font-medium hover:bg-blue-800 transition">
                        Sign in with Email
                    </Link>
                </div>

                {/* Terms & Conditions — centered */}
                <p className="text-xs text-gray-600 text-center mt-4 max-w-sm">
                    By clicking “Sign in,” you agree to LinkedIn’s{" "}
                    <span className="text-blue-700 cursor-pointer hover:underline">User Agreement</span>,{" "}
                    <span className="text-blue-700 cursor-pointer hover:underline">Privacy Policy</span>, and{" "}
                    <span className="text-blue-700 cursor-pointer hover:underline">Cookie Policy</span>.
                </p>

                {/* Join Now — centered */}
                <Link to="/signup" className="text-sm text-gray-700 mt-6 ">
                    New to LinkedIn?{" "}
                    <span className="text-blue-700 font-medium cursor-pointer hover:underline">
                        Join now
                    </span>
                </Link>
            </div>
        </div>
    );
};

export default LandingPage;
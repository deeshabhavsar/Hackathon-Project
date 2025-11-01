//write rafce to generate this code snippet
//jsx file to control navbar component
import React from 'react'
import { Link } from 'react-router-dom'

const Navbar1 = () => {       //means you’re creating a constant function(constant variable - a variable that cannot be reassigned) named navbar1
    return (
        <nav className="w-[150%] bg-gray-100 md:px-[100px] px-[20px] py-4 box-border flex justify-between">
            {/*grey background color with logo */}
            <Link to="/" className="flex gap-0 items-center cursor-pointer">
                <h3 className="text-blue-800 font-bold text-3xl">Linked</h3>
                <img src={'https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png'} alt="LinkedInLogo" className="w-7 h-7" />
            </Link>

            /* Right side: Buttons */
            <div className="flex gap-4">
                <button className="text-blue-800 font-medium px-4 py-2 rounded hover:bg-blue-50 transition">
                    Login
                </button>
                <button className="bg-blue-800 text-white font-medium px-4 py-2 rounded hover:bg-blue-700 transition">
                    Sign Up
                </button>
            </div>
        </nav>
    );
};

export default Navbar1;
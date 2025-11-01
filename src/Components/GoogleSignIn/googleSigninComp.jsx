import React from 'react'
import { GoogleLogin } from '@react-oauth/google'



const GoogleSigninComp = () => {                 //component should start with uppercase letter to follow React conventions
    // Function to handle successful login
    const handleOnSuccess = (credentialResponse) => {
        console.log('Login Successful:', credentialResponse);
        // You can add further logic here, such as sending the token to your backend server
    }

    return (
        <div>
            <GoogleLogin
                onSuccess={(credentialResponse) => {
                    handleOnSuccess(credentialResponse);
                }}
                onError={() => {
                    console.log('Login Failed');
                }}
            />
        </div>
    )
}

export default GoogleSigninComp
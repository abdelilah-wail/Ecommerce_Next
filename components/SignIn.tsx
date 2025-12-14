import { SignInButton } from '@clerk/nextjs'
import React from 'react'

const SignIn = () => {
    return (
        // To make it in the site not quit the page we use mode='modal'
        <SignInButton mode='modal' >
            <div className="flex items-center  gap-2">
            <button className="text-sm font-semibold text-white hover:cursor-pointer border-2 bg-primary_blue hoverEffect px-4 py-2 hover:text-primary_blue hover:bg-white hover:border-primary_blue rounded-md">
                Login
            </button>
            <button className="text-sm font-semibold text-primary_blue hover:cursor-pointer border-2 border-primary_blue hoverEffect px-3 py-2 hover:text-white hover:bg-primary_blue rounded-md">

                Sign Up
            </button>
            </div>
        </SignInButton>
    )
}

export default SignIn

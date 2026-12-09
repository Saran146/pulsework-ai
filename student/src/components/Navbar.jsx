import React from 'react'
import { Link } from 'react-router-dom'

function Navbar(){
    return(
        <nav className="bg-blue-500 text-2xl p-4 text-white">
            <h1 className="text-xl font-bold">student management system</h1>
        <div className="flex space-x-4"> 
            <Link to="/register" className="hover:underline">Register</Link>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/ai-chat" className="hover:text-green-600">AI Chat</Link>
        </div>
           
        </nav>
    )
}

export default Navbar
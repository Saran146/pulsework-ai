import React from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './page/DashBoard'
import Login from './page/Login'
import Counter from './components/Counter'
import UserInput from './components/UserInput'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'
import Students from './components/Students'
import Settings from './components/Settings'
import About from './components/About' 
import Crash from './page/Crash'
import Register from './page/Register'
import AIChat from './page/AIChat'
const App = () => {
  return (
    <>
    <Navbar/>
    <div className="flex">
      <Sidebar/>
    
      <Routes>
        <Route path="/" element={<DashBoard/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/students" element={<Students/>}/>
        <Route path="/settings" element={<Settings/>}/> 
        <Route path="/crash" element={<Crash/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/ai-chat" element={<AIChat />} />

      </Routes>
 

    
      {/* < Counter/> */}
    </div>
    <Footer/>
    {/* <Login/> */}
   {/* <UserInput/> */}
  
    
    
    </>
  )
}

export default App
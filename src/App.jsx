import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar1 from './Components/Navbar/navbar.jsx'
import LandingPage from './pages/LandingPage/landingPage.jsx'
import SignUp from './pages/SignUp/signUp.jsx'
import SignIn from './pages/SignIn/signIn.jsx'
import Footer from './Components/Footer/footer.jsx'
import Navbar2 from './Components/Navbar2/navbar2.jsx'
import Feed from './pages/Feeds/feed.jsx'
import {Routes, Route} from 'react-router-dom'  //for navigation between different pages

function App() {
  const isLogIn = true; // Change this to false to test Navbar1 (not logged in)

  return (
    <div className='bg-gray-100 w-[100%] box-border'>
      {isLogIn ? <Navbar2 /> : <Navbar1 />}  {/*if user is logged in, show Navbar2 else show Navbar1*/}
      <Routes>
        <Route path="/" element={<LandingPage />} />  {/*defining route for landing page*/}
        <Route path="/signup" element={<SignUp />} />  {/*defining route for sign up page*/}
        <Route path="/signin" element={<SignIn />} />  {/*defining route for sign in page*/}
        <Route path="/feed" element={<Feed />} />  {/*defining route for feed page*/}
      </Routes>
      <Footer />
    </div>
  )
}

export default App


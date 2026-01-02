import React from 'react'
import SignUp from './Pages/SignUp'
import Login from "./Pages/Login"
import Navbar from "./Components/Navbar"
import ContactUs from "./Components/ContactUs"
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import HomePage from './Pages/HomePage'
import About from './Components/About'
import PrivacyPolicy from './Pages/PrivacyPolicy'
import RefundPolicy from './Pages/RefundPolicy'


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/refund' element={<RefundPolicy />}></Route>
          <Route path='/policy' element={<PrivacyPolicy />}></Route>
          <Route path='/' element={<Login />} />
          <Route path='/signup' element={<SignUp />} />
          {/* <Route path='/navbar' element={<Navbar/>} /> */}
          <Route path='/contactus' element={<ContactUs />} />
          <Route path='/home' element={<HomePage />} />
          <Route path='/about' element={<About />} />
        </Routes>
      </BrowserRouter>
    </>

  )
}

export default App

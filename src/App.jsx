import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Register from './pages/Register'
import MyBooking from './pages/MyBooking'
import Coursedetils from './pages/Coursedetils'
import Login from './pages/Login'
import AdminBookings from './pages/admin/AdminBookings'

function App() {
  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/courses' element={<Courses/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/mybooking' element={<MyBooking/>}/>
      <Route path='/coursdetils/:id' element={<Coursedetils/>}/>
      <Route path='/admin/bookings' element={<AdminBookings/>}/>
    </Routes>
    <Footer/>
    </>
  )
}

export default App
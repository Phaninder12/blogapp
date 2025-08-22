import React from 'react'
import { Routes, Route } from 'react-router-dom' 
import Hero from './Hero'
import About from './About'
import NoPage from './NoPage'
import AdminLogin from './Admin/AdminLogin'
import DashBoard from './Admin/DashBoard'
import Welcome from './Admin/Welcome'
import AddBlog from './Admin/AddBlog'
import ViewBlog from './Admin/ViewBlog'
import Contact from './Contact'
import Author from './Author'   // ✅ import here

const Routing = () => {
  return (
    <Routes>
      <Route path='/' element={<Hero />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact/> } />
      <Route path='/login' element={<AdminLogin />} />

      {/* Dashboard nested routes */}
      <Route path='/dashboard' element={<DashBoard />}>
        <Route index element={<Welcome />} /> 
      </Route>

      {/* Direct routes */}
      <Route path='/addblog' element={<AddBlog />} />
      <Route path='/viewblog' element={<ViewBlog />} />
      <Route path='/author' element={<Author />} />   

      <Route path='*' element={<NoPage />} />
    </Routes>
  )
}

export default Routing

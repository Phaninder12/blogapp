import React, { useContext, useState } from 'react'
import { useNavigate } from "react-router-dom"
import { LoginData } from '../../../App'

const AdminLogin = () => {
  const [details, setDetails] = useState({ email: "", password: "" })
  const [login, setLogin] = useContext(LoginData)
  const navigate = useNavigate()

  const changeData = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value })
  }
  const submitHandler = (e) => {
    e.preventDefault()
    console.log(details)
    const { email, password } = details

    if (email === "admin@blog.com" && password === "admin") {
      setLogin(true)
      navigate("/dashboard")
    }
    else {
      alert("Invalid Credientals")
    }
  }
  return (
    <div className='container p-5'>
      <div className='col-lg-6 shadow my-5  mx-auto'>
        <form onSubmit={submitHandler}>
          <input type='email' onChange={changeData} name='email' placeholder='Email Address' className='form-control mb-3' />
          <input type='password' onChange={changeData} name='password' placeholder='password' className='form-control mb-3' />
          <input type='submit' className='form-control mb-3 btn btn-success' />
        </form>
      </div>
    </div>
  )
}

export default AdminLogin

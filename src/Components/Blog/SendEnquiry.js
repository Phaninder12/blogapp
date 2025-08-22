import axios from 'axios'
import React, { useState } from 'react'

const SendEnquiry = () => {
  const [enquiry,setEnquiry] = useState({name:'',mobile:'',email:'',message:''})
  const changeData = (e)=>{
    setEnquiry({...enquiry,[e.target.name]:e.target.value})
  }
  
  const submitHandler = (e)=>{
    e.preventDefault()
    console.log()
    axios.post(`http://localhost:5000/enquries`,enquiry)

    .then(()=>{
      alert("enquiry Sent")
      setEnquiry({name:'',mobile:'',email:'',message:''})
    })

    .catch((err)=>
    console.log(err)
  )
  }
  const {name,mobile,email,message} = enquiry
  return (
    <div>
     <form onSubmit={submitHandler} >
        <input type='text' name= "name" value={name} onChange = {changeData} placeholder='Enter Name' className='form-control mb-3' />
        <p id='nameError'></p>
        <input type='number' name= "mobile" value={mobile} onChange = {changeData} placeholder='Mobile number' className='form-control mb-3' />
        <p id='mobileError'></p>
        <input type='email' name= "email" value={email} onChange = {changeData} placeholder='Email Address' className='form-control mb-3' />
        <p id='emailError'></p>
        <textarea name= "message" value={message} onChange = {changeData} placeholder='Message' className='form-control mb-3'></textarea>
        <input type='submit' className='btn btn-success' />
      </form> 
    </div>
  )
}

export default SendEnquiry

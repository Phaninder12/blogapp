import React from 'react'
import error from "./Assets/error.jpeg"
import { Link } from "react-router-dom";
const NoPage = () => {
  return (
    
       <div className='container p-5 text-center'>
      <Link to='/'>
        <img src={error} alt='404 error' className='w-50' />
      </Link>
    </div>
    
  )
}

export default NoPage

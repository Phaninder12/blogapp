import axios from 'axios'
import React, { useEffect, useState } from 'react'

const CallApi = (api) => {
  const[data,setData] = useState("")
    useEffect(()=>{
        axios.get(`http://localhost:5000/${api}`)
        .then((res) => setData(res.data))
      .catch((err) => console.log(err))
    })
  return data
}

export default CallApi

import React,{useState }from 'react'
import axios from 'axios'

const Addblogs = () => {
  const [blogs, setblogs] = useState({
    authors: '',
    story: '',
    moral: ''
  });

  const changeData = (e) => {
    setblogs({
      ...blogs,
      [e.target.name]: e.target.value
    });
  };

  const submitHandler = (e) => {
    e.preventDefault();
    console.log(blogs);
    axios.post(`http://localhost:5000/blogs`, blogs)
      .then(() => {
        alert("blogs data added successfully");
      })
      .catch((err) => {
        console.log(err);
      });
  };
  return (
       <div className='col lg-6 mx-auto shadow my-5 p-5'>
      <h2>Add blogs</h2>
      <form onSubmit={submitHandler}>
        <input
          type='text'
          name='authors'
          onChange={changeData}
          placeholder='Enter authors'
          className='form-control mb-3'
        />
        <input
          type='text'
          name='story'
          onChange={changeData}
          placeholder='Enter Story'
          className='form-control mb-3'
        />
        <input
          type='text'
          name='moral'
          onChange={changeData}
          placeholder='Enter Moral'
          className='form-control mb-3'
        />
        <input
          type='submit'
          className='form-control mb-3'
        />
      </form>
    </div>
  )
}

export default Addblogs

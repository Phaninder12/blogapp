import React, { useEffect, useState } from 'react'
import axios from 'axios'

const ViewBlogs = () => {
  const [blogs, setblogs] = useState([])
  const [currentblogs, setCurrentblogs] = useState({  authors: '', story: '', moral: '' })

  useEffect(() => {
    fetchblogs()
  }, [])

    const fetchblogs = () => {
    axios.get('http://localhost:5000/blogs')
      .then((res) => setblogs(res.data))
      .catch((err) => console.log(err))
  }

  const deleteClass = (id) => {
    axios.delete(`http://localhost:5000/blogs/${id}`)
      .then(() => {
        alert("blogs Deleted")
        fetchblogs()
      })
      .catch((err) => console.log(err))
  }

  const getOneRecord = (id) => {
    axios.get(`http://localhost:5000/blogs/${id}`)
      .then((res) => setCurrentblogs(res.data))
      .catch((err) => console.log(err))
  }

  const changeData = (e) => {
    setCurrentblogs({ ...currentblogs, [e.target.name]: e.target.value })
  }

  const submitHandler = (e) => {
    e.preventDefault()
    axios.put(`http://localhost:5000/blogs/${currentblogs.id}`, currentblogs)
      .then(() => {
        alert("blogs Updated")
        fetchblogs()
      })
      .catch((err) => console.log(err))
  }
  

  return (
   <section className='container p-5'>
      <h1 className='text-center mb-5'>Blogs</h1>
      <table className='table table-bordered'>
        <thead>
          <tr>
            <th>Authors</th>
            <th>Story</th>
            <th>Moral</th>
            
          </tr>
        </thead>
        <tbody>
          {blogs.map((blg, index) => (
            <tr key={index}>
              <td>{blg.authors}</td>
              <td>{blg.description}</td>
              <td>{blg.moral}</td>
              <td>
                <button
                  onClick={() => getOneRecord(blg.id)}
                  data-bs-toggle="modal"
                  data-bs-target="#update"
                  className='btn btn-primary me-3'
                >
                  <i className="bi bi-pencil"></i>
                </button>
                <button
                  onClick={() => deleteClass(blg.id)}
                  className='btn btn-danger'
                >
                  <i className="bi bi-trash3"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Update Modal */}
      <div className='modal fade' id='update'>
        <div className='modal-dialog'>
          <div className='modal-content'>
            <div className='modal-header'>
              <h5>Update Class</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className='modal-body'>
              <form onSubmit={submitHandler}>
                <input type='text' name="authors" value={currentblogs.authors} onChange={changeData} placeholder='Enter authors' className='form-control mb-3' />
                <input type='text' name="description" value={currentblogs.description} onChange={changeData} placeholder='Enter Description' className='form-control mb-3' />
                <input type='text' name="moral" value={currentblogs.moral} onChange={changeData} placeholder='Enter Moral' className='form-control mb-3' />
                <input type='submit' className='btn btn-success' data-bs-dismiss="modal" value="Update" />
              </form>
            </div>
            <div className='modal-footer'></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ViewBlogs

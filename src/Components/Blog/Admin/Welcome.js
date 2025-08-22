import React from 'react'
import useCallApi from './CallApi'

const Welcome = () => {
  const Blog = useCallApi(`blog`)
  const enquries = useCallApi(`enquries`)

  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100">
      {/* Heading */}
      <h1 className="mb-4 text-center">Welcome to Admin Dashboard</h1>

      {/* Stats row */}
      <div className="row g-4 justify-content-center">
        {/* Blog count */}
        <div className="col-auto">
          <div className="card shadow-sm">
            <div
              className="card-body d-flex flex-column align-items-center justify-content-center"
              style={{ height: "150px", width: "150px" }}
            >
              <h1 className="mb-0">{Blog.length}</h1>
              <h5 className="mb-0">blog</h5>
            </div>
          </div>
        </div>

        {/* Example: enquiries count (optional) */}
        {/* <div className="col-auto">
          <div className="card shadow-sm">
            <div
              className="card-body d-flex flex-column align-items-center justify-content-center"
              style={{ height: "150px", width: "150px" }}
            >
              <h1 className="mb-0">{enquries.length}</h1>
              <h5 className="mb-0">enquiries</h5>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  )
}

export default Welcome

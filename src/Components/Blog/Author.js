import React, { useEffect, useState } from "react";
import axios from "axios";

const Authors = () => {
  const [authors, setAuthors] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [selectedAuthor, setSelectedAuthor] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/blogs")
      .then((res) => {
        const uniqueAuthors = [...new Set(res.data.map((blog) => blog.authors))];
        setAuthors(uniqueAuthors);
        setBlogs(res.data);
      })
      .catch((err) => console.log(err));
  }, []);

  // Filter blogs by selected author
  const filteredBlogs = selectedAuthor
    ? blogs.filter((b) => b.authors === selectedAuthor)
    : [];

  return (
    <div className="container mt-4">
      <h2 className="mb-3 text-center">Authors</h2>
      <table className="table table-bordered text-center">
        <thead>
          <tr>
            <th>Author</th>
          </tr>
        </thead>
        <tbody>
          {authors.map((author, index) => (
            <tr
              key={index}
              style={{ cursor: "pointer" }}
              onClick={() => setSelectedAuthor(author)}
            >
              <td>{author}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedAuthor && (
        <div className="mt-5">
          <h3 className="text-center">Blogs by {selectedAuthor}</h3>
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Story</th>
                <th>Moral</th>
              </tr>
            </thead>
            <tbody>
              {filteredBlogs.map((blog) => (
                <tr key={blog.id}>
                  <td>{blog.story}</td>
                  <td>{blog.moral}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Authors;

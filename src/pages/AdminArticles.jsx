import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminArticles() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);

  const loadPosts = () => {
    fetch("https://dummyjson.com/posts")
      .then((res) => res.json())
      .then((data) => setPosts(data.posts));
  };

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/auth/login");
    }

    loadPosts();
  }, [navigate]);

  const deletePost = async (id) => {
    await fetch(`https://dummyjson.com/posts/${id}`, {
      method: "DELETE",
    });

    setPosts(posts.filter((post) => post.id !== id));
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div>
      <h1>Admin Articles</h1>

      <button onClick={() => navigate("/admin/articles/create")}>
        Create Article
      </button>

      <button onClick={logout}>Logout</button>

      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Views</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {posts.map((post) => (
            <tr key={post.id}>
              <td>{post.id}</td>
              <td>{post.title}</td>
              <td>{post.views}</td>
              <td>
                <button onClick={() => navigate(`/admin/articles/edit/${post.id}`)}>
                  Edit
                </button>

                <button onClick={() => deletePost(post.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminArticles;
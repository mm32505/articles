import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/posts")
      .then((response) => response.json())
      .then((data) => {
        setPosts(data.posts);
      });
  }, []);

  return (
    <div>
      <h1>Articles</h1>

      {posts.map((post) => (
        <div key={post.id}>
          <Link to={`/${post.id}`}>
  <h3>{post.title}</h3>
</Link> 
          <p>{post.body}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Home;
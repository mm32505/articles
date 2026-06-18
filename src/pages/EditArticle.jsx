import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    fetch(`https://dummyjson.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTitle(data.title);
        setBody(data.body);
      });
  }, [id]);

  const updateArticle = async (e) => {
    e.preventDefault();

    await fetch(`https://dummyjson.com/posts/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: title,
        body: body,
      }),
    });

    alert("Article updated");
    navigate("/admin/articles");
  };

  return (
    <form onSubmit={updateArticle}>
      <h1>Edit Article</h1>

      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <textarea
        placeholder="Body"
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />

      <br />
      <br />

      <button type="submit">Update Article</button>
    </form>
  );
}

export default EditArticle;
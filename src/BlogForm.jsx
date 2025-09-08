import { useState } from "react";

export default function BlogForm({ addPost }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    addPost({ title, content });
    setTitle("");
    setContent("");
  }

  return (
    <form onSubmit={handleSubmit} className="blog-form">
      <input
        type="text"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="input"
      />
      <textarea
        placeholder="Blog Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="textarea"
      ></textarea>
      <button type="submit" className="btn">
        Add Post
      </button>
    </form>
  );
}

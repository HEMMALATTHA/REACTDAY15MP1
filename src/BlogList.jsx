import { useEffect } from "react";

export default function BlogList({ posts }) {
  useEffect(() => {
    if (posts.length > 0) {
      document.title = posts[0].title; // Dynamic page title (latest post)
    } else {
      document.title = "Personal Blog";
    }
  }, [posts]);

  return (
    <div className="blog-list">
      {posts.length === 0 ? (
        <p className="empty">No blog posts yet. Add one!</p>
      ) : (
        posts.map((post, index) => (
          <div key={index} className="blog-card">
            <h2 className="blog-title">{post.title}</h2>
            <p className="blog-content">{post.content}</p>
          </div>
        ))
      )}
    </div>
  );
}

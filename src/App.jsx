import { useTheme } from "./BlogContext";
import { useLocalStorage } from "./useLocalStorage";
import BlogForm from "./BlogForm";
import BlogList from "./BlogList";

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [posts, setPosts] = useLocalStorage("blog-posts", []);

  function addPost(post) {
    setPosts([post, ...posts]); // Newest post on top
  }

  return (
    <div className={`app ${theme}`}>
      <header className="header">
        <h1>Personal Blog</h1>
        <button onClick={toggleTheme} className="btn small">
          Toggle {theme === "light" ? "Dark" : "Light"}
        </button>
      </header>
      <BlogForm addPost={addPost} />
      <BlogList posts={posts} />
    </div>
  );
}

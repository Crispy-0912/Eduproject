import React, { useEffect, useState } from "react";
import "../styles/Posts.css";
import {
  FaUserCircle,
  FaImage,
  FaPaperclip,
  FaTrash,
  FaThumbsUp,
  FaShare,
} from "react-icons/fa";

const Posts = () => {
  const [posts, setPosts] = useState([]);
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("posts")) || [];
    setPosts(stored);
  }, []);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = () => {
    if (!content && !image && !file) {
      alert("Post cannot be empty");
      return;
    }

    const newPost = {
      id: Date.now(),
      user: "Crispy",
      content,
      time: Date.now(),
      likes: 0,
      liked: false,
      comments: [],
      image: image ? URL.createObjectURL(image) : null,
      file: file ? { name: file.name, url: URL.createObjectURL(file) } : null,
    };

    setPosts([newPost, ...posts]);
    setContent("");
    setImage(null);
    setFile(null);
  };

  const likePost = (id) => {
    setPosts(
      posts.map((p) =>
        p.id === id
          ? {
              ...p,
              liked: !p.liked,
              likes: p.liked ? p.likes - 1 : p.likes + 1,
            }
          : p,
      ),
    );
  };

  const deletePost = (id) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  const sharePost = (text) => {
    navigator.clipboard.writeText(text);
    alert("Post copied to clipboard!");
  };

  const addComment = (id, text) => {
    if (!text.trim()) return;

    setPosts(
      posts.map((p) =>
        p.id === id
          ? {
              ...p,
              comments: [...p.comments, { user: "Crispy", text }],
            }
          : p,
      ),
    );
  };

  const timeAgo = (time) => {
    const diff = Math.floor((Date.now() - time) / 1000);
    if (diff < 60) return "Just now";
    if (diff < 3600) return `${Math.floor(diff / 60)}m`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
    return `${Math.floor(diff / 86400)}d`;
  };

  return (
    <div className="feed-container">
      {/* Create Post */}
      <div className="create-post">
        <div className="user-info">
          <FaUserCircle />
          <span>Crispy</span>
        </div>

        <textarea
          placeholder="Start a post"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <div className="post-options">
          <label className="upload-btn">
            <FaImage /> Photo
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </label>

          <label className="upload-btn">
            <FaPaperclip /> File
            <input
              type="file"
              hidden
              onChange={(e) => setFile(e.target.files[0])}
            />
          </label>

          <button onClick={addPost}>Post</button>
        </div>
      </div>

      {/* Posts */}
      {posts.map((post) => (
        <div className="post-card" key={post.id}>
          <div className="post-header">
            <div className="post-user">
              <FaUserCircle />
              <div>
                <strong>{post.user}</strong>
                <small>{timeAgo(post.time)}</small>
              </div>
            </div>
            <FaTrash className="delete" onClick={() => deletePost(post.id)} />
          </div>

          {post.content && <div className="post-content">{post.content}</div>}

          {post.image && (
            <img src={post.image} alt="post" className="post-img" />
          )}

          {post.file && (
            <a href={post.file.url} download className="file-link">
              📎 {post.file.name}
            </a>
          )}

          <div className="post-actions">
            <div className="action-btn" onClick={() => likePost(post.id)}>
              <FaThumbsUp className={post.liked ? "liked" : ""} />
              <span>Like {post.likes}</span>
            </div>

            <div className="action-btn" onClick={() => sharePost(post.content)}>
              <FaShare />
              <span>Share</span>
            </div>
          </div>

          <div className="comment-section">
            <input
              type="text"
              placeholder="Add a comment…"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  addComment(post.id, e.target.value);
                  e.target.value = "";
                }
              }}
            />

            {post.comments.map((c, i) => (
              <div className="comment" key={i}>
                <strong>{c.user}</strong> {c.text}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Posts;

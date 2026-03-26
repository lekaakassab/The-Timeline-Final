import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [postText, setPostText] = useState("");

  useEffect(() => {
    const savedPosts = localStorage.getItem("posts");
    if (savedPosts) {
      setPosts(JSON.parse(savedPosts));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(posts));
  }, [posts]);

  const addPost = () => {
    if (postText.trim().length < 25) return;

    const newPost = {
      id: Date.now(),
      author: "Cory Whiteland",
      text: postText,
      createdAt: new Date().toISOString(),
      comments: []
    };

    setPosts([newPost, ...posts]);
    setPostText("");
  };

  const deletePost = (postId) => {
    const updatedPosts = posts.filter((post) => post.id !== postId);
    setPosts(updatedPosts);
  };

  const addComment = (postId, commentText) => {
    if (commentText.trim().length < 25) return;

    const updatedPosts = posts.map((post) => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [
            ...post.comments,
            {
              id: Date.now(),
              author: "Victor Tran",
              text: commentText,
              createdAt: new Date().toISOString()
            }
          ]
        };
      }
      return post;
    });

    setPosts(updatedPosts);
  };

  const deleteComment = (postId, commentId) => {
    const updatedPosts = posts.map((post) => {
      if (post.id === postId) {
        return {
          ...post,
          comments: post.comments.filter((comment) => comment.id !== commentId)
        };
      }
      return post;
    });

    setPosts(updatedPosts);
  };

  return (
    <div className="container">
      <h1 className="title">Timeline</h1>

      <div className="form-box">
        <label className="label">Post a message</label>
        <textarea
          className="textarea"
          value={postText}
          onChange={(e) => setPostText(e.target.value)}
        />
        <button className="post-btn" onClick={addPost}>
          Post a message
        </button>
      </div>

      {posts.map((post) => (
        <PostItem
          key={post.id}
          post={post}
          deletePost={deletePost}
          addComment={addComment}
          deleteComment={deleteComment}
        />
      ))}
    </div>
  );
}

function PostItem({ post, deletePost, addComment, deleteComment }) {
  const [commentText, setCommentText] = useState("");

  const sortedComments = [...post.comments].sort(
    (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
  );

  return (
    <div className="post-card">
      <div className="post-header">
        {post.author} - {formatDate(post.createdAt)}
      </div>

      <p className="post-text">{post.text}</p>

      <button className="small-btn" onClick={() => deletePost(post.id)}>
        Delete Post
      </button>

      {sortedComments.map((comment) => (
        <div key={comment.id} className="comment-item">
          <div className="comment-header">
            {comment.author} - {formatDate(comment.createdAt)}
          </div>
          <p className="comment-text">{comment.text}</p>
          <button
            className="small-btn"
            onClick={() => deleteComment(post.id, comment.id)}
          >
            Delete Comment
          </button>
        </div>
      ))}

      <div className="comment-form">
        <label className="label small-label">Post a comment</label>
        <input
          className="input"
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
        />
        <button
          className="comment-btn"
          onClick={() => {
            addComment(post.id, commentText);
            setCommentText("");
          }}
        >
          Post a comment
        </button>
      </div>
    </div>
  );
}

function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { month: "long", day: "numeric", year: "numeric" };
  return date.toLocaleDateString("en-US", options);
}

export default App;
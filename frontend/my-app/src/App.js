import { useEffect, useState } from "react";
import "./App.css";
import api from  "./api"; // client axios

function App() {
  const [users, setUsers] = useState([]);
  const [queryId, setQueryId] = useState("");
  const [queriedUser, setQueriedUser] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState("");

  // Chargement initial
  useEffect(() => {
    loadUsers();
    loadComments();
  }, []);

  const loadUsers = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error loading users:", err.message);
    }
  };

  const loadComments = async () => {
    try {
      const res = await api.get("/comments");
      setComments(res.data);
    } catch (err) {
      console.error("Error loading comments:", err.message);
    }
  };

  const handleQuery = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post(
        "/user",
        `SELECT id, name FROM users WHERE id = ${queryId}`,
        {
          headers: {
            "Content-Type": "text/plain",
          },
        }
      );
      setQueriedUser(response.data);
    } catch (err) {
      console.error("Error querying user:", err.message);
      setQueriedUser(null);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/comment", newComment, {
        headers: {
          "Content-Type": "text/plain",
        },
      });
      setNewComment("");
      loadComments();
    } catch (err) {
      console.error("Error submitting comment:", err.message);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        {/* --- USERS --- */}
        <section
          style={{
            marginBottom: "3rem",
            border: "2px solid #61dafb",
            padding: "1rem",
            borderRadius: "8px",
          }}
        >
          <h3>Users IDs in SQLite</h3>

          {users.map((u) => (
            <p key={u.id}>{u.id}</p>
          ))}

          <form onSubmit={handleQuery} style={{ marginTop: "1rem" }}>
            <input
              type="text"
              placeholder="Enter user ID"
              value={queryId}
              onChange={(e) => setQueryId(e.target.value)}
              required
            />
            <button type="submit">Query User</button>
          </form>

          {queriedUser && queriedUser.length > 0 && (
            <div style={{ marginTop: "1rem" }}>
              <h3>Queried User:</h3>
              {queriedUser.map((u) => (
                <p key={u.id}>
                  ID: {u.id} — Name: {u.name}
                </p>
              ))}
            </div>
          )}
        </section>

        {/* --- COMMENTS --- */}
        <section
          style={{
            border: "2px solid #ff6b6b",
            padding: "1rem",
            borderRadius: "8px",
          }}
        >
          <form onSubmit={handleCommentSubmit} style={{ marginTop: "1rem" }}>
            <textarea
              placeholder="Enter your comment"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              style={{
                width: "80%",
                height: "80px",
                marginBottom: "0.5rem",
                padding: "0.5rem",
                fontSize: "1rem",
              }}
              required
            />
            <br />
            <button type="submit">Post Comment</button>
          </form>

          <div
            style={{
              marginTop: "2rem",
              textAlign: "left",
              maxWidth: "80%",
              margin: "2rem auto",
            }}
          >
            <h3>Comments:</h3>
            {comments.length === 0 ? (
              <p>No comments yet. TYPE ONE NOW !</p>
            ) : (
              comments.map((comment) => (
                <div
                  key={comment.id}
                  style={{
                    background: "#282c34",
                    padding: "1rem",
                    marginBottom: "1rem",
                    borderRadius: "4px",
                    border: "1px solid #444",
                  }}
                >
                  {comment.content}
                </div>
              ))
            )}
          </div>
        </section>
      </header>
    </div>
  );
}

export default App;
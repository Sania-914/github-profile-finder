import { useState } from "react";

function App() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchUser = async () => {
    setError("");
    setUser(null);
    setRepos([]);
    if (!username) return setError("Please enter a username");

    setLoading(true);
    try {
      const res = await fetch(`https://api.github.com/users/${username}`);
      if (!res.ok) {
        if (res.status === 404) throw new Error("User not found");
        else throw new Error(`Server error: ${res.status}`);
      }
      const data = await res.json();
      setUser(data);

      // Fetch public repositories
      const reposRes = await fetch(data.repos_url);
      const reposData = await reposRes.json();
      setRepos(reposData);
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  // Inline styles for quick professional look
  const inputStyle = {
    padding: "10px",
    width: "250px",
    marginRight: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "16px",
  };

  const buttonStyle = {
    padding: "10px 15px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#28a745",
    color: "#fff",
    fontSize: "16px",
    cursor: "pointer",
  };

  const cardStyle = {
    marginTop: "20px",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.25)",
    maxWidth: "500px",
    marginLeft: "auto",
    marginRight: "auto",
    textAlign: "center",
    backgroundColor: "#f0f8ff",
  };

  const repoStyle = {
    textAlign: "left",
    borderTop: "1px solid #ddd",
    padding: "10px 0",
  };

  const repoLinkStyle = {
    color: "#007bff",
    textDecoration: "none",
    fontWeight: "bold",
  };

  const errorStyle = {
    color: "#dc3545",
    marginTop: "20px",
    textAlign: "center",
  };

  const loadingStyle = {
    marginTop: "20px",
    textAlign: "center",
    fontWeight: "bold",
    color: "#17a2b8",
  };

  return (
    <div style={{ padding: "50px", fontFamily: "Arial, sans-serif", backgroundColor: "#e9ecef", minHeight: "100vh" }}>
      <h1 style={{ textAlign: "center", color: "#343a40" }}>GitHub Profile Finder</h1>
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <input
          type="text"
          placeholder="GitHub username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={inputStyle}
        />
        <button onClick={fetchUser} style={buttonStyle}>
          Search
        </button>
      </div>

      {loading && <p style={loadingStyle}>Loading...</p>}
      {error && <p style={errorStyle}>{error}</p>}

      {user && (
        <div style={cardStyle}>
          <img
            src={user.avatar_url}
            alt={user.login}
            style={{ width: "120px", borderRadius: "50%", border: "2px solid #007bff" }}
          />
          <h2 style={{ marginTop: "10px", color: "#343a40" }}>{user.name || user.login}</h2>
          <p style={{ fontStyle: "italic", color: "#555" }}>{user.bio}</p>
          <p>
            Followers: <strong>{user.followers}</strong> | Following:{" "}
            <strong>{user.following}</strong>
          </p>
          <p>Public Repos: {user.public_repos}</p>
          <a
            href={user.html_url}
            target="_blank"
            style={{ color: "#007bff", textDecoration: "none", marginTop: "10px", display: "block" }}
          >
            View Profile
          </a>

          {/* Public Repositories */}
          {repos.length > 0 && (
            <div style={{ marginTop: "20px", textAlign: "left" }}>
              <h3 style={{ borderBottom: "1px solid #ccc", paddingBottom: "5px", color: "#343a40" }}>
                Public Repositories
              </h3>
              {repos.map((repo) => (
                <div key={repo.id} style={repoStyle}>
                  <a href={repo.html_url} target="_blank" style={repoLinkStyle}>
                    {repo.name}
                  </a>
                  {repo.description && <p style={{ color: "#555", fontSize: "14px" }}>{repo.description}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
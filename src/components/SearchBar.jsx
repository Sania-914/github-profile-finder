import { useState } from "react";

function SearchBar({ setProfile, setRepos, setLoading, setError }) {
  const [username, setUsername] = useState("");

  const fetchProfile = async () => {
    if (!username) return;

    setLoading(true);
    setError("");
    setProfile(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (response.status === 404) {
        setError("User not found");
        setLoading(false);
        return;
      }

      const data = await response.json();
      setProfile(data);

      // Fetch Repositories
      const repoResponse = await fetch(
        `https://api.github.com/users/${username}/repos`
      );

      const repoData = await repoResponse.json();
      setRepos(repoData);

    } catch {
      setError("Something went wrong");
    }

    setLoading(false);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Enter GitHub username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={fetchProfile}>Search</button>
    </div>
  );
}

export default SearchBar;
function ProfileCard({ profile, repos }) {
  return (
    <div style={{ marginTop: "30px" }}>
      <img src={profile.avatar_url} width="120" />

      <h2>{profile.name}</h2>

      <p>{profile.bio}</p>

      <p>Followers: {profile.followers}</p>
      <p>Following: {profile.following}</p>
      <p>Repos: {profile.public_repos}</p>

      <a href={profile.html_url} target="_blank">
        Visit GitHub
      </a>

      <h3>Repositories</h3>

      {repos.slice(0, 5).map((repo) => (
        <p key={repo.id}>{repo.name}</p>
      ))}
    </div>
  );
}

export default ProfileCard;
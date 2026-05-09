import { Link } from "react-router-dom";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  return (
    <div className="container">
      <nav className="navbar">
        <h2>Profile</h2>
        <Link to="/">Home</Link>
      </nav>

      <div className="profile-card">
        <h3>User Information</h3>
        <p>
          <strong>Name:</strong> {user.name}
        </p>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
      </div>
    </div>
  );
}

export default Profile;
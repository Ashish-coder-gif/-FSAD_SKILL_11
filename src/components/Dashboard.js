import { Link } from "react-router-dom";
import "../App.css";

export default function Dashboard() {
  return (
    <div className="page">
      <h1>Dashboard</h1>
      <p>Pick a list to explore:</p>

      <div className="button-grid">
        <Link to="/local-users" className="btn">
          Local users
        </Link>
        <Link to="/users-api" className="btn">
          Users API
        </Link>
        <Link to="/fake-posts" className="btn">
          Fake posts
        </Link>
      </div>
    </div>
  );
}

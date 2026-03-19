import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import LocalUserList from "./components/LocalUserList";
import UserList from "./components/UserList";
import FakePostList from "./components/FakePostList";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="navbar">
          <div className="navLogo">React Router Demo</div>
          <nav className="navLinks">
            <NavLink
              to="/"
              end
              className={({ isActive }) => (isActive ? "navLink active" : "navLink")}
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/local-users"
              className={({ isActive }) => (isActive ? "navLink active" : "navLink")}
            >
              Local Users
            </NavLink>
            <NavLink
              to="/users-api"
              className={({ isActive }) => (isActive ? "navLink active" : "navLink")}
            >
              Users API
            </NavLink>
            <NavLink
              to="/fake-posts"
              className={({ isActive }) => (isActive ? "navLink active" : "navLink")}
            >
              Fake Posts
            </NavLink>
          </nav>
        </header>

        <main className="main">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/local-users" element={<LocalUserList />} />
            <Route path="/users-api" element={<UserList />} />
            <Route path="/fake-posts" element={<FakePostList />} />
            <Route path="*" element={<Dashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

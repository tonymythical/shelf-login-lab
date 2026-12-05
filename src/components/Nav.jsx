import { NavLink } from "react-router";

import JumpToBook from "./JumpToBook.jsx";
import { useAuth } from "../context/AuthContext.jsx";

function navClass({ isActive }) {
  return isActive ? "nav-link nav-on" : "nav-link";
}

function Nav() {
  const { user, logout } = useAuth();

  return (
    <nav className="nav">
      <NavLink end to="/" className={navClass}>
        Home
      </NavLink>
      <NavLink end to="/books" className={navClass}>
        My shelf
      </NavLink>
      <NavLink to="/books/reading" className={navClass}>
        Reading
      </NavLink>
      <NavLink to="/books/want" className={navClass}>
        Want to read
      </NavLink>
      <NavLink to="/books/done" className={navClass}>
        Finished
      </NavLink>
      <NavLink to="/about" className={navClass}>
        About
      </NavLink>
      <JumpToBook />
      {user ? (
        <button
          className="nav-link nav-button"
          onClick={() => logout()}
        >
          Log out {user.name}
        </button>
      ) : (
        <NavLink to="/login" className={navClass}>
          Sign in
        </NavLink>
      )}
    </nav>
  );
}

export default Nav;
import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const isLoggedIn = !!localStorage.getItem("kc_user");
  const loc = useLocation();

  return (
    <nav className="navbar navbar-expand bg-dark px-3">
      <Link to="/" className="navbar-brand text-white">Trim & Glow</Link>
      <div className="ms-auto">
        <Link className={`btn btn-sm btn-outline-light me-2 ${loc.pathname === '/' ? 'active' : ''}`} to="/">
          home
        </Link>
          <Link className={`btn btn-sm btn-outline-light me-2 ${loc.pathname === '/app' ? 'active' : ''}`} to="/app">
          map
        </Link>
     <Link className="btn btn-sm btn-outline-light me-2" to="/profile">profile</Link>
        <Link className={`btn btn-sm btn-outline-light me-2 ${loc.pathname === '/compare' ? 'active' : ''}`} to="/compare">
          Compare
        </Link>
       
      </div>
    </nav>
  );
}

export default Navbar;

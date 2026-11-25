import { Link, NavLink } from "react-router-dom";

import "./Layout.css";

export const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="parent">
    <header className="top_header">
      <Link to="/">
        <h1>The Social Code</h1>
      </Link>

      <div className="tabs">
        <Link to="/user_profile">
          <p>PROFILE</p>
        </Link>
        <Link to="/upload_page">
          <p>UPLOAD</p>
        </Link>
      </div>
    </header>

    <main className="container">{children}</main>
  </div>
);

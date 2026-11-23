import { Link, NavLink } from "react-router-dom";

export const Layout = ({ children }: { children: React.ReactNode }) => (
  <div>
    <header
      style={{
        background: "linear-gradient(125deg,#173d65,#23658b)",
        color: "#fff",
        padding: "18px 20px",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <Link
          to="/"
          style={{ color: "#fff", fontWeight: 700, fontSize: "1.2rem" }}
        >
          Library Management
        </Link>
        <nav style={{ display: "flex", gap: "12px" }}>
          <NavLink
            to="/loans"
            style={({ isActive }) => ({
              color: "#fff",
              fontWeight: isActive ? 700 : 400,
              textDecoration: isActive ? "underline" : "none",
            })}
          >
            Loans
          </NavLink>
          <NavLink
            to="/members"
            style={({ isActive }) => ({
              color: "#fff",
              fontWeight: isActive ? 700 : 400,
              textDecoration: isActive ? "underline" : "none",
            })}
          >
            Members (TODO)
          </NavLink>
          <NavLink
            to="/collection"
            style={({ isActive }) => ({
              color: "#fff",
              fontWeight: isActive ? 700 : 400,
              textDecoration: isActive ? "underline" : "none",
            })}
          >
            Collection (TODO)
          </NavLink>
        </nav>
      </div>
    </header>
    <main className="container">{children}</main>
  </div>
);

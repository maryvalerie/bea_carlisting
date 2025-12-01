import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav
      style={{
        background: "#1d3557",
        padding: "15px",
        display: "flex",
        gap: "25px",
        fontSize: "18px",
      }}
    >
      <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
        Home
      </Link>

      <Link to="/cars" style={{ color: "#fff", textDecoration: "none" }}>
        Cars
      </Link>

      <Link to="/order" style={{ color: "#fff", textDecoration: "none" }}>
        Order Form
      </Link>
    </nav>
  );
}

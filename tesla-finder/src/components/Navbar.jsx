import { Link } from "react-router-dom";
function Navbar() {
  return (
    <nav style={styles.nav}>
      {" "}
      <h2 style={styles.logo}>Tesla Finder</h2>{" "}
      <div style={styles.links}>
        {" "}
        <Link to="/" style={styles.link}>
          Home
        </Link>{" "}
        <Link to="/about" style={styles.link}>
          About
        </Link>{" "}
      </div>{" "}
    </nav>
  );
}
const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#111",
    color: "white",
  },
  logo: { margin: 0 },
  links: { display: "flex", gap: "1.5rem" },
  link: { color: "white", textDecoration: "none", fontSize: "1.1rem" },
};
export default Navbar;

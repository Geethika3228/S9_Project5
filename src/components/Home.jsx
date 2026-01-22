import { Link, useLocation } from "react-router-dom";
import "../styles/home.css";

function Home() {
  const location = useLocation();

  return (
    <div className="center">
      <div className="header">
        <Link to="/">Main</Link>
        <Link to="/home">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <h1>Home Page</h1>

      <h2 style={{ color: "green" }}>
        Message : {location.state?.course}
      </h2>
    </div>
  );
}

export default Home;

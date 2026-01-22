import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "../styles/master.css";

function Master() {
  const [message, setMessage] = useState("");
  const location = useLocation();

  return (
    <>
      <div className="center">
        <div className="header">
          <Link to="/">Main</Link>

          {/* PASS MESSAGE HERE */}
          <Link to="/home" state={{ course: message }}>
            Home
          </Link>

          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <h1>This is Main Page</h1>

        <input
          type="text"
          placeholder="Enter Message"
          style={{
            width: 400,
            height: 100,
            padding: 10,
            color: "blue",
            backgroundColor: "yellow",
            fontSize: 20,
          }}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <p>I'm belongs to --- {location.state?.course}</p>
    </>
  );
}

export default Master;

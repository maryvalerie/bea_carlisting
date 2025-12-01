import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        backgroundImage: `url("https://i.pinimg.com/736x/81/8b/7d/818b7d2dc99c931a2d9de81b85cb6f93.jpg")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingLeft: "60px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          background: "rgba(0, 0, 0, 0.55)",
          padding: "40px",
          borderRadius: "15px",
          maxWidth: "550px",
          color: "white",
        }}
      >
        <h1 style={{ fontSize: "45px", marginBottom: "20px" }}>
          Find the Perfect Car for Your Lifestyle
        </h1>

        <p style={{ fontSize: "18px", lineHeight: "1.5" }}>
          Discover our selection of top quality vehicles built for comfort,
          performance, and your next adventure. Start browsing and find the car
          that feels like it’s made for you.
        </p>

        <Link
          to="/cars"
          style={{
            display: "inline-block",
            marginTop: "25px",
            padding: "12px 22px",
            background: "#ffcc00",
            color: "#333",
            borderRadius: "8px",
            fontWeight: "bold",
            fontSize: "16px",
            textDecoration: "none",
          }}
        >
          Browse Cars →
        </Link>
      </div>
    </div>
  );
}

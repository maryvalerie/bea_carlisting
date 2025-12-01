import React from "react";
import { Link } from "react-router-dom";

const cars = [
  {
    id: 1,
    name: "Toyota Vios",
    image: "https://i.pinimg.com/1200x/d7/88/4a/d7884af47ddc10e9b22f9c1ae6fbf86e.jpg",
    description: "Reliable and fuel-efficient sedan perfect for daily use.",
    price: 850000
  },
  {
    id: 2,
    name: "Honda Civic",
    image: "https://i.pinimg.com/736x/6e/8b/4e/6e8b4e3b4f69fba6657bed812896580b.jpg",
    description: "Sporty design with powerful engine performance.",
    price: 1200000
  },
  {
    id: 3,
    name: "Toyota Hilux",
    image: "https://i.pinimg.com/1200x/0b/82/22/0b82223f064292be7cf5d939f555993b.jpg",
    description: "Strong and durable pick-up truck for all terrains.",
    price: 1500000
  },
  {
    id: 4,
    name: "Ford Ranger",
    image: "https://i.pinimg.com/736x/47/a7/4b/47a74b1f6342f0c8450cfff85678763f.jpg",
    description: "Rugged capability with modern interior comfort.",
    price: 1650000
  }
];

export default function Cars() {
  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        backgroundImage:
          "url('https://i.pinimg.com/736x/81/8b/7d/818b7d2dc99c931a2d9de81b85cb6f93.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        padding: "0",
        margin: "0"
      }}
    >
      <div
        style={{
          background: "rgba(0,0,0,0.5)",
          width: "100%",
          minHeight: "100vh",
          padding: "50px 0"
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "white",
            fontSize: "48px",
            fontWeight: "bold",
            marginBottom: "20px"
          }}
        >
          🚗 Available Cars
        </h1>

        <div
          style={{
            width: "90%",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "30px"
          }}
        >
          {cars.map((car) => (
            <div
              key={car.id}
              style={{
                background: "rgba(255,255,255,0.9)",
                borderRadius: "15px",
                padding: "20px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                backdropFilter: "blur(5px)",
                textAlign: "center"
              }}
            >
              <img
                src={car.image}
                alt={car.name}
                style={{
                  width: "100%",
                  height: "180px",
                  borderRadius: "12px",
                  objectFit: "cover"
                }}
              />
              <h3 style={{ marginTop: "15px", fontSize: "22px" }}>{car.name}</h3>
              <p style={{ color: "#333", fontSize: "14px" }}>{car.description}</p>

              {/* FUNCTIONAL ORDER BUTTON */}
              <Link
                to="/order"
                state={{ car }}
                style={{ textDecoration: "none" }}
              >
                <button
                  style={{
                    marginTop: "25px",
                    background: "#ffcc00",
                    border: "none",
                    padding: "12px 22px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    transition: "0.3s"
                  }}
                >
                  Order Now
                </button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

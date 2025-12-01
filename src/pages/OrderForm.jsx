import React, { useState } from "react";
import { useLocation } from "react-router-dom";

export default function OrderForm() {
  const { state } = useLocation();
  const car = state?.car;

  // FORM STATES
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [qty, setQty] = useState(1);

  if (!car) {
    return (
      <h2 style={{ padding: "20px", color: "red" }}>
        ⚠ No car selected. Please go back to Cars page.
      </h2>
    );
  }

  const total = car.price * qty;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !phone || !address) {
      alert("⚠ Please fill out all fields!");
      return;
    }

    alert(
      `✔ Order Submitted!\n\n` +
        `Car: ${car.name}\n` +
        `Quantity: ${qty}\n` +
        `Total: ₱${total.toLocaleString()}\n\n` +
        `Customer: ${name}\nEmail: ${email}\nPhone: ${phone}`
    );
  };

  return (
    <div
      style={{
        width: "100vw",
        minHeight: "100vh",
        backgroundImage:
          "url('https://i.pinimg.com/1200x/db/03/c0/db03c090f3453aa392e368f65667b6d9.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        padding: "30px 0",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "90%",
          maxWidth: "650px",
          padding: "35px",
          borderRadius: "20px",
          background: "rgba(255,255,255,0.15)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
          color: "white",
          boxShadow: "0 8px 25px rgba(0,0,0,0.4)",
        }}
      >
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
          📝 Car Order Form
        </h1>

        {/* CAR PREVIEW */}
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <img
            src={car.image}
            alt={car.name}
            style={{
              width: "100%",
              maxWidth: "380px",
              borderRadius: "15px",
              boxShadow: "0 5px 20px rgba(0,0,0,0.5)",
              objectFit: "cover",
            }}
          />
          <h2 style={{ marginTop: "15px" }}>{car.name}</h2>
          <p style={{ fontSize: "20px", marginTop: "-5px" }}>
            Price:{" "}
            <strong style={{ color: "#ffcc00" }}>
              ₱{car.price.toLocaleString()}
            </strong>
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          <label>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Juan Dela Cruz"
            required
            style={inputStyle}
          />

          <label>Email Address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="juan@gmail.com"
            required
            style={inputStyle}
          />

          <label>Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09XXXXXXXXX"
            required
            style={inputStyle}
          />

          <label>Complete Address</label>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Street, Barangay, City, Province"
            required
            style={{ ...inputStyle, height: "80px" }}
          />

          <label>Quantity</label>
          <input
            type="number"
            min="1"
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            style={inputStyle}
          />

          <h3 style={{ marginTop: "20px" }}>
            Total Price:{" "}
            <span style={{ color: "#ffcc00" }}>
              ₱{total.toLocaleString()}
            </span>
          </h3>

          <button
            type="submit"
            style={{
              width: "100%",
              background: "#ffcc00",
              padding: "14px",
              border: "none",
              borderRadius: "10px",
              fontWeight: "bold",
              marginTop: "25px",
              cursor: "pointer",
              fontSize: "18px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          >
            Submit Order
          </button>
        </form>
      </div>
    </div>
  );
}

// INPUT STYLE
const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "8px 0 20px 0",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  outline: "none",
  background: "rgba(255,255,255,0.8)",
};

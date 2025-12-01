import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Cars from "./pages/Cars";
import OrderForm from "./pages/OrderForm";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      {/* REMOVE THE PADDING WRAPPER! */}
      <div style={{ width: "100%", minHeight: "100vh", margin: 0, padding: 0 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/order" element={<OrderForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;

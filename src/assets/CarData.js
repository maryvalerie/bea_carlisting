import mustang from "./cars/mustang.jpg";
import tesla from "./cars/tesla.jpg";
import supra from "./cars/supra.jpg";

// Add more cars later if you want

const CarData = [
  {
    id: 1,
    name: "Ford Mustang",
    price: "₱2,500,000",
    image: mustang,
    description: "A powerful American muscle car with V8 performance."
  },
  {
    id: 2,
    name: "Tesla Model S",
    price: "₱4,000,000",
    image: tesla,
    description: "A premium electric sedan with autopilot and long range."
  },
  {
    id: 3,
    name: "Toyota Supra",
    price: "₱3,800,000",
    image: supra,
    description: "A legendary Japanese sports car—fast, stylish, iconic."
  }
];

export default CarData;

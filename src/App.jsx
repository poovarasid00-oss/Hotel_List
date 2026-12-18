import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import AddHotel from "./pages/AddHotel";
import EditHotel from "./pages/EditHotel";
import HotelDetails from "./pages/HotelDetails";

export default function App() {
  return <><Header /><Routes>
    <Route path="/" element={<Home />} />
    <Route path="/add" element={<AddHotel />} />
    <Route path="/edit/:id" element={<EditHotel />} />
    <Route path="/hotels/:id" element={<HotelDetails />} />
    <Route path="*" element={<main className="page-container"><h1>Page not found</h1><a href="/">Go home</a></main>} />
  </Routes><footer className="footer"><div className="footer-inner"><div><h2>MDB Hotels</h2><p>Find your comfortable stay.</p></div><div><strong>Explore</strong><p><a href="/">Home</a></p><p><a href="/add">Add hotel</a></p></div><div><strong>About</strong><p>Hotel List Management CRUD Project</p><small>© 2026 MDB Hotels</small></div></div></footer></>;
}

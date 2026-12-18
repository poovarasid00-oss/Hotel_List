import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { deleteHotel } from "../features/hotels/hotelSlice";
import { imageUrl } from "../utils/api";

export default function HotelCard({ hotel, onDeleted, grid = false }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [saved,setSaved] = useState(() => JSON.parse(localStorage.getItem("savedHotels") || "[]").includes(hotel.id));
  const toggleSaved = () => {
    const current = JSON.parse(localStorage.getItem("savedHotels") || "[]");
    const next = saved ? current.filter(id=>id!==hotel.id) : [...current,hotel.id];
    localStorage.setItem("savedHotels",JSON.stringify(next)); setSaved(!saved);
  };
  const remove = async () => {
    if (!window.confirm(`Delete "${hotel.title}"? This also removes its uploaded image.`)) return;
    try { await dispatch(deleteHotel(hotel.id)).unwrap(); window.alert("Hotel deleted successfully."); onDeleted?.(); }
    catch (error) { window.alert(error); }
  };
  return <article className={`hotel-card ${grid ? "hotel-grid-card" : ""}`}>
    <Link to={`/hotels/${hotel.id}`} className="hotel-image-link"><img className="hotel-image" src={imageUrl(hotel.image)} alt={hotel.title}/></Link>
    <div className="hotel-info">
      <div className="hotel-heading">
        <div><Link to={`/hotels/${hotel.id}`} className="hotel-title">{hotel.title}</Link><div className="hotel-meta">{hotel.category} · {hotel.location}</div></div>
        <strong className="price">₹{Number(hotel.price).toLocaleString("en-IN")} <small>/ day</small></strong>
      </div>
      <div className="stars">{"★".repeat(Math.round(Number(hotel.rating)||4))}{"☆".repeat(5-Math.round(Number(hotel.rating)||4))} <span>{Number(hotel.rating||4).toFixed(1)} / 5</span></div>
      <p>{hotel.description}</p>
      <div className="card-actions">
        <Link className="primary-btn small" to={`/hotels/${hotel.id}`}>View Details</Link>
        <button className="outline-btn small" onClick={()=>navigate(`/edit/${hotel.id}`)}>Edit</button>
        <button className="danger-btn small" onClick={remove}>Delete</button>
        <button className={`save-btn small ${saved?"saved":""}`} onClick={toggleSaved}>{saved?"♥ Saved":"♡ Wishlist"}</button>
      </div>
    </div>
  </article>;
}

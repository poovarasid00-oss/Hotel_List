import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { saveHotel } from "../features/hotels/hotelSlice";
import { imageUrl } from "../utils/api";

const empty = { title: "", description: "", latitude: "", longitude: "", price: "", category: "Budget Hotels", location: "Chennai", rating: "4" };

export default function HotelForm({ initialHotel = null }) {
  const [form, setForm] = useState(empty);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const saving = useSelector((state) => state.hotels.saving);

  useEffect(() => {
    if (initialHotel) {
      setForm({
        title: initialHotel.title, description: initialHotel.description,
        latitude: initialHotel.latitude, longitude: initialHotel.longitude, price: initialHotel.price,
        category: initialHotel.category || "Budget Hotels", location: initialHotel.location || "Chennai", rating: initialHotel.rating || 4
      });
      setPreview(imageUrl(initialHotel.image));
    }
  }, [initialHotel]);

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (!form.title.trim() || !form.description.trim()) return setError("Enter hotel title and description.");
    if (!initialHotel && !file) return setError("Please choose a hotel image.");
    const lat = Number(form.latitude), lng = Number(form.longitude), price = Number(form.price);
    if (form.latitude === "" || !Number.isFinite(lat) || lat < -90 || lat > 90) return setError("Latitude must be between -90 and 90.");
    if (form.longitude === "" || !Number.isFinite(lng) || lng < -180 || lng > 180) return setError("Longitude must be between -180 and 180.");
    if (form.price === "" || !Number.isFinite(price) || price <= 0) return setError("Price must be greater than zero.");

    const data = new FormData();
    Object.entries(form).forEach(([key, value]) => data.append(key, value));
    if (file) data.append("image", file);
    try {
      await dispatch(saveHotel({ id: initialHotel?.id, formData: data })).unwrap();
      window.alert(initialHotel ? "Hotel updated successfully." : "Hotel added successfully.");
      navigate("/");
    } catch (err) { setError(err); }
  };

  return <form className="form-card" onSubmit={submit}>
    <div className="form-grid">
      <label className="full">Hotel image {!initialHotel && <span className="required">*</span>}
        <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={(e) => setFile(e.target.files[0] || null)} />
        <small>JPG, PNG, WEBP or GIF. Maximum size: 5 MB.</small>
      </label>
      {preview && <div className="preview-wrap full"><img src={preview} alt="Hotel preview" /></div>}
      <label className="full">Hotel title *
        <input name="title" value={form.title} onChange={change} maxLength="150" placeholder="Example: Ocean View Resort" required />
      </label>
      <label className="full">Description *
        <textarea name="description" value={form.description} onChange={change} rows="4" placeholder="Write a short description..." required />
      </label>
      <label>Latitude *
        <input type="number" step="any" min="-90" max="90" name="latitude" value={form.latitude} onChange={change} placeholder="13.0827" required />
      </label>
      <label>Longitude *
        <input type="number" step="any" min="-180" max="180" name="longitude" value={form.longitude} onChange={change} placeholder="80.2707" required />
      </label>
      <label>Category *
        <select name="category" value={form.category} onChange={change}>
          {["Luxury Hotels","Budget Hotels","Resorts","Beach Hotels","Business Hotels","Family Hotels"].map((item)=><option key={item}>{item}</option>)}
        </select>
      </label>
      <label>Location *
        <select name="location" value={form.location} onChange={change}>
          {["Chennai","Bangalore","Coimbatore","Ooty","Madurai","Kodaikanal","Pondicherry"].map((item)=><option key={item}>{item}</option>)}
        </select>
      </label>
      <label>Price per day (₹) *
        <input type="number" min="1" step="0.01" name="price" value={form.price} onChange={change} placeholder="2500" required />
      </label>
      <label>Guest rating *
        <select name="rating" value={form.rating} onChange={change}>
          <option value="5">5 stars</option><option value="4">4 stars</option><option value="3">3 stars</option><option value="2">2 stars</option><option value="1">1 star</option>
        </select>
      </label>
    </div>
    {error && <p className="error-message">{error}</p>}
    <div className="form-actions">
      <button className="primary-btn" disabled={saving}>{saving ? "Saving..." : initialHotel ? "Update Hotel" : "Add Hotel"}</button>
      <button type="button" className="outline-btn" onClick={() => navigate("/")}>Cancel</button>
    </div>
  </form>;
}

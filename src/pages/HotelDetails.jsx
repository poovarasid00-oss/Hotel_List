// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, useParams } from "react-router-dom";
// import { Helmet } from "react-helmet-async";
// import { fetchHotelById } from "../features/hotels/hotelSlice";
// import { imageUrl } from "../utils/api";

// export default function HotelDetails() {
//   const { id } = useParams();
//   const dispatch = useDispatch();
//   const { selectedHotel, loading, error } = useSelector((state) => state.hotels);
//   useEffect(() => { dispatch(fetchHotelById(id)); }, [dispatch, id]);
//   if (loading) return <main className="page-container"><p>Loading hotel...</p></main>;
//   if (error || !selectedHotel) return <main className="page-container"><p className="error-message">{error || "Hotel not found."}</p><Link to="/">Back to hotels</Link></main>;
//   const hotel = selectedHotel;
//   const mapUrl = `https://www.openstreetmap.org/?mlat=${hotel.latitude}&mlon=${hotel.longitude}#map=14/${hotel.latitude}/${hotel.longitude}`;
//   const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${Number(hotel.longitude)-0.02}%2C${Number(hotel.latitude)-0.02}%2C${Number(hotel.longitude)+0.02}%2C${Number(hotel.latitude)+0.02}&layer=mapnik&marker=${hotel.latitude}%2C${hotel.longitude}`;
//   return <main className="page-container">
//     <Helmet><title>{hotel.title} | MDB Hotels</title><meta name="description" content={hotel.description.slice(0, 155)} /></Helmet>
//     <Link to="/" className="back-link">← Back to hotels</Link>
//     <div className="detail-grid">
//       <img className="detail-image" src={imageUrl(hotel.image)} alt={hotel.title} />
//       <div className="detail-info"><p className="eyebrow blue">HOTEL DETAILS</p><h1>{hotel.title}</h1><div className="stars">{"★".repeat(Math.round(Number(hotel.rating)||4))}{"☆".repeat(5-Math.round(Number(hotel.rating)||4))} <span>{Number(hotel.rating||4).toFixed(1)} / 5 · {hotel.category} · {hotel.location}</span></div><p>{hotel.description}</p><div className="detail-price">₹{Number(hotel.price).toLocaleString("en-IN")} <small>/ night</small></div><p className="coordinates"></p><Link className="primary-btn" to={`/edit/${hotel.id}`}>Edit hotel</Link></div>
//     </div>
//     <section className="map-section"><h2>Hotel location</h2><p className="muted">Map location based on the latitude and longitude entered for this hotel.</p><iframe title="Hotel location map" src={embedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe><a href={mapUrl} target="_blank" rel="noreferrer" className="text-button">Open larger map ↗</a></section>
//   </main>;
// }


import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { fetchHotelById } from "../features/hotels/hotelSlice";
import { imageUrl } from "../utils/api";

export default function HotelDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { selectedHotel, loading, error } = useSelector(
    (state) => state.hotels
  );

  useEffect(() => {
    dispatch(fetchHotelById(id));
  }, [dispatch, id]);

  if (loading)
    return (
      <main className="page-container">
        <p>Loading hotel...</p>
      </main>
    );

  if (error || !selectedHotel)
    return (
      <main className="page-container">
        <p className="error-message">
          {error || "Hotel not found."}
        </p>
        <Link to="/">Back to hotels</Link>
      </main>
    );

  const hotel = selectedHotel;

  const mapUrl = `https://www.openstreetmap.org/?mlat=${hotel.latitude}&mlon=${hotel.longitude}#map=14/${hotel.latitude}/${hotel.longitude}`;

  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${Number(hotel.longitude) - 0.02}%2C${Number(hotel.latitude) - 0.02}%2C${Number(hotel.longitude) + 0.02}%2C${Number(hotel.latitude) + 0.02}&layer=mapnik&marker=${hotel.latitude}%2C${hotel.longitude}`;

  return (
    <main className="page-container">
      <Helmet>
        <title>{hotel.title} | MDB Hotels</title>
        <meta
          name="description"
          content={hotel.description.slice(0, 155)}
        />
      </Helmet>

      <Link to="/" className="back-link">
        ← Back to hotels
      </Link>

      <div className="detail-grid">
        <img
          className="detail-image"
          src={imageUrl(hotel.image)}
          alt={hotel.title}
        />

        <div className="detail-info">
          <p className="eyebrow blue">HOTEL DETAILS</p>

          <h1>{hotel.title}</h1>

          <div className="stars">
            {"★".repeat(Math.round(Number(hotel.rating) || 4))}
            {"☆".repeat(5 - Math.round(Number(hotel.rating) || 4))}
            <span>
              {Number(hotel.rating || 4).toFixed(1)} / 5 ·{" "}
              {hotel.category} · {hotel.location}
            </span>
          </div>

          <p>{hotel.description}</p>

          <div className="detail-price">
            ₹{Number(hotel.price).toLocaleString("en-IN")}
            <small> / night</small>
          </div>

          {/* Hotel latitude and longitude */}
          <div className="coordinates">
            <p>
              <strong>Latitude:</strong> {hotel.latitude}
            </p>
            <p>
              <strong>Longitude:</strong> {hotel.longitude}
            </p>
          </div>

          <Link className="primary-btn" to={`/edit/${hotel.id}`}>
            Edit hotel
          </Link>
        </div>
      </div>

      {/* Hotel location map */}
      <section className="map-section">
        <h2>Hotel location</h2>

        <p className="muted">
          Exact map location based on the hotel's latitude and longitude.
        </p>

        <iframe
          title="Hotel location map"
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>

        <a
          href={mapUrl}
          target="_blank"
          rel="noreferrer"
          className="text-button"
        >
          Open larger map ↗
        </a>
      </section>
    </main>
  );
}

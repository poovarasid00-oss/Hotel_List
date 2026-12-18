import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { fetchHotelById } from "../features/hotels/hotelSlice";
import HotelForm from "../components/HotelForm";
export default function EditHotel() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedHotel, loading, error } = useSelector((state) => state.hotels);
  useEffect(() => { dispatch(fetchHotelById(id)); }, [dispatch, id]);
  return <main className="page-container narrow"><Helmet><title>Edit Hotel | MDB Hotels</title></Helmet><p className="eyebrow blue">UPDATE LISTING</p><h1>Edit hotel</h1>{loading && <p>Loading hotel...</p>}{error && <p className="error-message">{error}</p>}{selectedHotel && <HotelForm initialHotel={selectedHotel} />}</main>;
}

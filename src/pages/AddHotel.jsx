import { Helmet } from "react-helmet-async";
import HotelForm from "../components/HotelForm";
export default function AddHotel() {
  return <main className="page-container narrow"><Helmet><title>Add Hotel | MDB Hotels</title></Helmet><p className="eyebrow blue">CREATE LISTING</p><h1>Add a new hotel</h1><p className="muted">Enter the hotel details below. Fields marked * are required.</p><HotelForm /></main>;
}

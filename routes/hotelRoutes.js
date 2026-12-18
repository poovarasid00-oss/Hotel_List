import { Router } from "express";
import { createHotel, updateHotel, deleteHotel, getHotels, getHotelById } from "../controllers/hotelController.js";
import { upload } from "../middleware/upload.js";

const router = Router();
router.get("/", getHotels);
router.get("/:id", getHotelById);
router.post("/", upload.single("image"), createHotel);
router.put("/:id", upload.single("image"), updateHotel);
router.delete("/:id", deleteHotel);

export default router;

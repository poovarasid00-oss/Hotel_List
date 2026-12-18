import pool from "../config/db.js";
import fs from "fs";
import path from "path";

const removeImage = (imagePath) => {
  if (!imagePath) return;
  const filePath = path.join(process.cwd(), imagePath.replace(/^\/+/, ""));
  if (fs.existsSync(filePath)) fs.unlink(filePath, () => {});
};

const parseHotel = (body) => ({
  title: String(body.title || "").trim(),
  description: String(body.description || "").trim(),
  latitude: Number(body.latitude),
  longitude: Number(body.longitude),
  price: Number(body.price),
  category: String(body.category || "Budget Hotels").trim(),
  location: String(body.location || "").trim(),
  rating: Number(body.rating || 4)
});

const validateHotel = (h) => {
  if (!h.title || h.title.length > 150) return "Title is required (maximum 150 characters).";
  if (!h.description) return "Description is required.";
  if (!Number.isFinite(h.latitude) || h.latitude < -90 || h.latitude > 90) return "Latitude must be between -90 and 90.";
  if (!Number.isFinite(h.longitude) || h.longitude < -180 || h.longitude > 180) return "Longitude must be between -180 and 180.";
  if (!Number.isFinite(h.price) || h.price <= 0) return "Price must be greater than zero.";
  if (!h.location) return "Location is required.";
  if (!["Luxury Hotels","Budget Hotels","Resorts","Beach Hotels","Business Hotels","Family Hotels"].includes(h.category)) return "Choose a valid hotel category.";
  if (!Number.isFinite(h.rating) || h.rating < 1 || h.rating > 5) return "Rating must be between 1 and 5.";
  return null;
};

export const createHotel = async (req, res, next) => {
  try {
    const h = parseHotel(req.body);
    const error = validateHotel(h);
    if (error) { if (req.file) removeImage(`uploads/${req.file.filename}`); return res.status(400).json({ message: error }); }
    if (!req.file) return res.status(400).json({ message: "Hotel image is required." });
    const image = `/uploads/${req.file.filename}`;
    const [result] = await pool.execute(
      "INSERT INTO hotels (image,title,description,latitude,longitude,price,category,location,rating) VALUES (?,?,?,?,?,?,?,?,?)",
      [image,h.title,h.description,h.latitude,h.longitude,h.price,h.category,h.location,h.rating]
    );
    const [rows] = await pool.execute("SELECT * FROM hotels WHERE id = ?", [result.insertId]);
    res.status(201).json({ message: "Hotel created successfully.", hotel: rows[0] });
  } catch (err) { next(err); }
};

export const updateHotel = async (req, res, next) => {
  try {
    const [existingRows] = await pool.execute("SELECT * FROM hotels WHERE id = ?", [req.params.id]);
    if (!existingRows.length) { if (req.file) removeImage(`uploads/${req.file.filename}`); return res.status(404).json({ message: "Hotel not found." }); }
    const h = parseHotel(req.body);
    const error = validateHotel(h);
    if (error) { if (req.file) removeImage(`uploads/${req.file.filename}`); return res.status(400).json({ message: error }); }
    const old = existingRows[0];
    const image = req.file ? `/uploads/${req.file.filename}` : old.image;
    await pool.execute(
      "UPDATE hotels SET image=?,title=?,description=?,latitude=?,longitude=?,price=?,category=?,location=?,rating=? WHERE id=?",
      [image,h.title,h.description,h.latitude,h.longitude,h.price,h.category,h.location,h.rating,req.params.id]
    );
    if (req.file) removeImage(old.image);
    const [rows] = await pool.execute("SELECT * FROM hotels WHERE id = ?", [req.params.id]);
    res.json({ message: "Hotel updated successfully.", hotel: rows[0] });
  } catch (err) { next(err); }
};

export const deleteHotel = async (req, res, next) => {
  try {
    const [rows] = await pool.execute("SELECT image FROM hotels WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Hotel not found." });
    await pool.execute("DELETE FROM hotels WHERE id = ?", [req.params.id]);
    removeImage(rows[0].image);
    res.json({ message: "Hotel deleted successfully." });
  } catch (err) { next(err); }
};

export const getHotels = async (req, res, next) => {
  try {
    const search = String(req.query.search || "").trim();
    const category = String(req.query.category || "").trim();
    const location = String(req.query.location || "").trim();
    const minPrice = req.query.minPrice === undefined || req.query.minPrice === "" ? null : Number(req.query.minPrice);
    const maxPrice = req.query.maxPrice === undefined || req.query.maxPrice === "" ? null : Number(req.query.maxPrice);
    const rating = req.query.rating ? Number(req.query.rating) : null;
    const limit = Math.min(Math.max(parseInt(req.query.limit,10) || 5,1),50);
    const offset = Math.max(parseInt(req.query.offset,10) || 0,0);
    const sort = ["latest","price_low","price_high","rating"].includes(req.query.sort) ? req.query.sort : "latest";
    if ((minPrice !== null && (!Number.isFinite(minPrice) || minPrice < 0)) || (maxPrice !== null && (!Number.isFinite(maxPrice) || maxPrice < 0))) return res.status(400).json({message:"Price filters must be valid numbers."});
    if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) return res.status(400).json({message:"Minimum price cannot exceed maximum price."});
    if (rating !== null && (!Number.isFinite(rating) || rating < 1 || rating > 5)) return res.status(400).json({message:"Rating must be between 1 and 5."});

    let where = " WHERE title LIKE ?";
    const params = [`%${search}%`];
    if (category) { where += " AND category = ?"; params.push(category); }
    if (location) { where += " AND location = ?"; params.push(location); }
    if (minPrice !== null) { where += " AND price >= ?"; params.push(minPrice); }
    if (maxPrice !== null) { where += " AND price <= ?"; params.push(maxPrice); }
    if (rating !== null) { where += " AND rating >= ?"; params.push(rating); }

    const order = sort === "price_low" ? "price ASC" : sort === "price_high" ? "price DESC" : sort === "rating" ? "rating DESC" : "created_at DESC";
    const [countRows] = await pool.execute(`SELECT COUNT(*) AS total FROM hotels${where}`, params);
    const [hotels] = await pool.execute(`SELECT * FROM hotels${where} ORDER BY ${order} LIMIT ? OFFSET ?`, [...params,limit,offset]);
    res.json({hotels,total:countRows[0].total,limit,offset});
  } catch (err) { next(err); }
};

export const getHotelById = async (req, res, next) => {
  try {
    const [rows] = await pool.execute("SELECT * FROM hotels WHERE id = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({message:"Hotel not found."});
    res.json({hotel:rows[0]});
  } catch (err) { next(err); }
};

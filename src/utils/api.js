export const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
export const imageUrl = (path) => path ? `${API_BASE}${path}` : "https://placehold.co/600x400?text=Hotel";

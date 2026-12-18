import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const fetchHotels = createAsyncThunk("hotels/fetchHotels", async (filters, thunkAPI) => {
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value !== "" && value !== null && value !== undefined) params.set(key, value);
  });
  const response = await fetch(`${API}/api/hotels?${params.toString()}`);
  const data = await response.json();
  if (!response.ok) return thunkAPI.rejectWithValue(data.message);
  return data;
});

export const fetchHotelById = createAsyncThunk("hotels/fetchHotelById", async (id, thunkAPI) => {
  const response = await fetch(`${API}/api/hotels/${id}`);
  const data = await response.json();
  if (!response.ok) return thunkAPI.rejectWithValue(data.message);
  return data.hotel;
});

export const saveHotel = createAsyncThunk("hotels/saveHotel", async ({ id, formData }, thunkAPI) => {
  const response = await fetch(`${API}/api/hotels${id ? `/${id}` : ""}`, {
    method: id ? "PUT" : "POST",
    body: formData
  });
  const data = await response.json();
  if (!response.ok) return thunkAPI.rejectWithValue(data.message);
  return data.hotel;
});

export const deleteHotel = createAsyncThunk("hotels/deleteHotel", async (id, thunkAPI) => {
  const response = await fetch(`${API}/api/hotels/${id}`, { method: "DELETE" });
  const data = await response.json();
  if (!response.ok) return thunkAPI.rejectWithValue(data.message);
  return id;
});

const hotelSlice = createSlice({
  name: "hotels",
  initialState: {
    items: [], total: 0, selectedHotel: null,
    loading: false, saving: false, error: null
  },
  reducers: { clearSelectedHotel: (state) => { state.selectedHotel = null; }, clearError: (state) => { state.error = null; } },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHotels.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(fetchHotels.fulfilled, (state, action) => { state.loading = false; state.items = action.payload.hotels; state.total = action.payload.total; })
      .addCase(fetchHotels.rejected, (state, action) => { state.loading = false; state.error = action.payload || action.error.message; })
      .addCase(fetchHotelById.pending, (state) => { state.loading = true; state.error = null; state.selectedHotel = null; })
      .addCase(fetchHotelById.fulfilled, (state, action) => { state.loading = false; state.selectedHotel = action.payload; })
      .addCase(fetchHotelById.rejected, (state, action) => { state.loading = false; state.error = action.payload || action.error.message; })
      .addCase(saveHotel.pending, (state) => { state.saving = true; state.error = null; })
      .addCase(saveHotel.fulfilled, (state) => { state.saving = false; })
      .addCase(saveHotel.rejected, (state, action) => { state.saving = false; state.error = action.payload || action.error.message; })
      .addCase(deleteHotel.fulfilled, (state, action) => { state.items = state.items.filter((hotel) => hotel.id !== action.payload); state.total -= 1; })
      .addCase(deleteHotel.rejected, (state, action) => { state.error = action.payload || action.error.message; });
  }
});

export const { clearSelectedHotel, clearError } = hotelSlice.actions;
export default hotelSlice.reducer;

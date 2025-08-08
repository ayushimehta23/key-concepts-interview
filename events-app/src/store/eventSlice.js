import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchEvents = createAsyncThunk("events/fetchEvents", async () => {
  const res = await axios.get("http://localhost:5000/events");
  return res.data;
});

export const createEvent = createAsyncThunk(
  "events/createEvent",
  async (event) => {
    const res = await axios.post("http://localhost:5000/events", event);
    return res.data;
  }
);

export const updateEvent = createAsyncThunk(
  "events/updateEvent",
  async (event) => {
    const res = await axios.put(
      `http://localhost:5000/events/${event.id}`,
      event
    );
    return res.data;
  }
);

export const deleteEvent = createAsyncThunk(
  "events/deleteEvent",
  async (id) => {
    await axios.delete(`http://localhost:5000/events/${id}`);
    return id;
  }
);

const eventSlice = createSlice({
  name: "events",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch Events
      .addCase(fetchEvents.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEvents.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchEvents.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Create Event
      .addCase(createEvent.fulfilled, (state, action) => {
        state.data.push(action.payload);
      })

      // Update Event
      .addCase(updateEvent.fulfilled, (state, action) => {
        const index = state.data.findIndex(
          (event) => String(event.id) === String(action.payload.id)
        );
        if (index !== -1) {
          state.data[index] = action.payload;
        }
      })

      // Delete Event
      .addCase(deleteEvent.fulfilled, (state, action) => {
        state.data = state.data.filter(
          (event) => String(event.id) !== String(action.payload)
        );
      });
  },
});

export default eventSlice.reducer;

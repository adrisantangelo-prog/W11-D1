import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const baseEndpoint = "https://strive-benchmark.herokuapp.com/api/jobs?search=";

// ACTION CREATOR ASINCRONO
// createAsyncThunk genera da solo 3 azioni:
// jobs/fetchJobs/pending, jobs/fetchJobs/fulfilled, jobs/fetchJobs/rejected
export const fetchJobs = createAsyncThunk("jobs/fetchJobs", async (query) => {
  const response = await fetch(baseEndpoint + query + "&limit=20");
  if (!response.ok) throw new Error(`Errore HTTP ${response.status}`);
  const { data } = await response.json();
  return data; // diventa action.payload in "fulfilled"
});

const jobsSlice = createSlice({
  name: "jobs",
  initialState: {
    items: [],
    isLoading: false,
    error: null,
  },
  reducers: {
    clearJobs: (state) => {
      state.items = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchJobs.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearJobs } = jobsSlice.actions;
export default jobsSlice.reducer;
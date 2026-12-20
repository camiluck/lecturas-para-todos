import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { restClient } from '../api/restClient';

export const fetchStats = createAsyncThunk('stats/fetch', () => restClient.getStats());

const statsSlice = createSlice({
  name: 'stats',
  initialState: { data: null, status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStats.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchStats.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.data = action.payload;
      })
      .addCase(fetchStats.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export default statsSlice.reducer;

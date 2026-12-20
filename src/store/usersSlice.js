// Estado de usuarios y sus préstamos (datos obtenidos por REST)
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { restClient } from '../api/restClient';

export const fetchUsers = createAsyncThunk('users/fetchAll', () => restClient.getUsers());
export const fetchUserById = createAsyncThunk('users/fetchOne', (id) => restClient.getUser(id));

const initialState = {
  list: [],
  listStatus: 'idle',
  listError: null,
  selected: null,
  selectedStatus: 'idle',
  selectedError: null,
  search: '',
};

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.listStatus = 'loading';
        state.listError = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.listStatus = 'succeeded';
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.listStatus = 'failed';
        state.listError = action.error.message;
      })
      .addCase(fetchUserById.pending, (state) => {
        state.selectedStatus = 'loading';
        state.selectedError = null;
        state.selected = null;
      })
      .addCase(fetchUserById.fulfilled, (state, action) => {
        state.selectedStatus = 'succeeded';
        state.selected = action.payload;
      })
      .addCase(fetchUserById.rejected, (state, action) => {
        state.selectedStatus = 'failed';
        state.selectedError = action.error.message;
      });
  },
});

export const { setSearch } = usersSlice.actions;

// Selector: filtra usuarios por nombre o por título de libro prestado
export const selectFilteredUsers = (state) => {
  const term = state.users.search.trim().toLowerCase();
  if (!term) return state.users.list;
  return state.users.list.filter(
    (u) =>
      u.name.toLowerCase().includes(term) ||
      u.loans.some((l) => l.book.title.toLowerCase().includes(term)),
  );
};

export default usersSlice.reducer;

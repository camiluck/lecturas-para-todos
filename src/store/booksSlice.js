// Estado de géneros y libros (datos obtenidos por GraphQL)
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { graphqlClient } from '../api/graphqlClient';

export const fetchGenres = createAsyncThunk('books/fetchGenres', () => graphqlClient.getGenres());
export const fetchBooksByGenre = createAsyncThunk('books/fetchByGenre', (genre) =>
  graphqlClient.getBooksByGenre(genre, 10),
);

const initialState = {
  genres: [],
  genresStatus: 'idle',
  genresError: null,
  selectedGenre: null,
  result: null,
  booksStatus: 'idle',
  booksError: null,
};

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {
    selectGenre(state, action) {
      state.selectedGenre = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGenres.pending, (state) => {
        state.genresStatus = 'loading';
        state.genresError = null;
      })
      .addCase(fetchGenres.fulfilled, (state, action) => {
        state.genresStatus = 'succeeded';
        state.genres = action.payload;
      })
      .addCase(fetchGenres.rejected, (state, action) => {
        state.genresStatus = 'failed';
        state.genresError = action.error.message;
      })
      .addCase(fetchBooksByGenre.pending, (state) => {
        state.booksStatus = 'loading';
        state.booksError = null;
      })
      .addCase(fetchBooksByGenre.fulfilled, (state, action) => {
        state.booksStatus = 'succeeded';
        state.result = action.payload;
      })
      .addCase(fetchBooksByGenre.rejected, (state, action) => {
        state.booksStatus = 'failed';
        state.booksError = action.error.message;
      });
  },
});

export const { selectGenre } = booksSlice.actions;
export default booksSlice.reducer;

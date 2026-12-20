import { combineReducers, configureStore } from '@reduxjs/toolkit';
import booksReducer from './booksSlice';
import statsReducer from './statsSlice';
import usersReducer from './usersSlice';

const rootReducer = combineReducers({
  stats: statsReducer,
  users: usersReducer,
  books: booksReducer,
});

// Fábrica del store: se usa en la app y en las pruebas (con estado inicial opcional)
export function setupStore(preloadedState) {
  return configureStore({ reducer: rootReducer, preloadedState });
}

export const store = setupStore();

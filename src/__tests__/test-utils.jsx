import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import { setupStore } from '../store';

// Renderiza con Redux + Router. Devuelve también el store para revisar el estado.
export function renderWithProviders(ui, { route = '/', store = setupStore() } = {}) {
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </Provider>,
    ),
  };
}

export const renderApp = (route = '/') => renderWithProviders(<App />, { route });

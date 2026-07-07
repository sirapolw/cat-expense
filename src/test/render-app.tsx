import { render, type RenderOptions } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { appRoutes } from '@/config/router/app-routes';

export function renderApp(initialPath = '/expenses', options?: RenderOptions) {
  const router = createMemoryRouter(appRoutes, { initialEntries: [initialPath] });

  return render(<RouterProvider router={router} />, options);
}

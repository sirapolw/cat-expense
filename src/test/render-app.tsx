import { render, type RenderOptions } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { AppQueryProvider } from '@/config/query/query-provider';
import { createQueryClient } from '@/config/query/query-client';
import { appRoutes } from '@/config/router/app-routes';

export function renderApp(
  initialPath = '/expenses',
  options?: RenderOptions,
): ReturnType<typeof render> {
  const router = createMemoryRouter(appRoutes, { initialEntries: [initialPath] });
  const queryClient = createQueryClient();

  return render(
    <AppQueryProvider client={queryClient}>
      <RouterProvider router={router} />
    </AppQueryProvider>,
    options,
  );
}

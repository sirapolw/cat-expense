import { QueryClientProvider } from '@tanstack/react-query';
import type { QueryClient } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { queryClient } from './query-client';

type AppQueryProviderProps = {
  children: ReactNode;
  client?: QueryClient;
};

export function AppQueryProvider({ children, client = queryClient }: AppQueryProviderProps) {
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

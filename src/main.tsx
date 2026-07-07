import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AppQueryProvider } from '@/config/query/query-provider';
import './styles/globals.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppQueryProvider>
      <App />
    </AppQueryProvider>
  </StrictMode>,
);

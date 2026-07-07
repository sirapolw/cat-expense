import { AppLayout } from '@/common/components/app-layout';
import { ExpensesScreen } from '@/modules/expenses';
import { SettingsScreen } from '@/modules/settings';
import { Navigate, type RouteObject } from 'react-router-dom';

export const appRoutes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/expenses" replace />,
      },
      {
        path: '/expenses',
        element: <ExpensesScreen />,
      },
      {
        path: '/settings',
        element: <SettingsScreen />,
      },
      {
        path: '*',
        element: <Navigate to="/expenses" replace />,
      },
    ],
  },
];

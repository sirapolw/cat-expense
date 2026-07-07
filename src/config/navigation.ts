import { ReceiptText, Settings } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type NavItem = {
  to: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

export const primaryNavItems: NavItem[] = [
  {
    to: '/expenses',
    label: 'Expenses',
    description: 'Track items, categories, and top-spend highlights.',
    icon: ReceiptText,
  },
  {
    to: '/settings',
    label: 'Settings',
    description: 'Review app routes, storage, and workspace details.',
    icon: Settings,
  },
];

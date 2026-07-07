import { Cat } from 'lucide-react';
import { NavLink, Outlet } from 'react-router-dom';
import { cn } from '@/common/lib/utils';
import { primaryNavItems } from '@/config/navigation';

export function AppLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-16 max-w-[1180px] items-stretch gap-8 px-5 max-md:min-h-14 max-md:gap-5 max-md:px-3">
          <NavLink
            className="flex shrink-0 items-center gap-2.5 text-sm font-bold text-foreground"
            aria-label="Cat Expense home"
            to="/expenses"
          >
            <span
              className="grid size-9 place-content-center rounded-md bg-primary text-primary-foreground max-md:size-8"
              aria-hidden="true"
            >
              <Cat size={20} />
            </span>
            <span>Cat Expense</span>
          </NavLink>

          <nav className="flex items-stretch gap-4" aria-label="Primary">
            {primaryNavItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-2 border-b-2 border-transparent px-1 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      isActive && 'border-primary text-foreground',
                    )
                  }
                  key={item.to}
                  to={item.to}
                >
                  <Icon size={17} aria-hidden="true" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </header>

      <Outlet />
    </div>
  );
}

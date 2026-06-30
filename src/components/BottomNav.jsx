import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { path: '/dashboard', icon: 'home', label: 'Home' },
  { path: '/payroll', icon: 'payments', label: 'Payroll' },
  { path: '/request-history', icon: 'pending_actions', label: 'Requests' },
  { path: '/admin/employees', icon: 'person', label: 'Profile' },
];

export default function BottomNav() {
  const loc = useLocation();

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 pb-safe px-2 bg-surface border-t border-outline-variant shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {navItems.map((item) => {
        const active = loc.pathname.startsWith(item.path);
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center gap-1 active:scale-90 transition-transform cursor-pointer px-2 py-1 rounded-xl ${
              active ? 'bg-secondary-container text-on-secondary-container' : 'text-on-surface-variant'
            }`}
          >
            <span className="material-symbols-outlined">{item.icon}</span>
            <span className={`font-label-sm text-label-sm ${active ? 'font-bold' : ''}`}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

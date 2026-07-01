import { Link, useLocation } from 'react-router-dom';

export default function AdminSidebar() {
  const loc = useLocation();

  const navItems = [
    { path: '/admin/overview', icon: 'dashboard', label: 'Dashboard' },
    { path: '/admin/employees', icon: 'groups', label: 'Directory' },
    { path: '#', icon: 'receipt_long', label: 'Payroll' },
    { path: '#', icon: 'card_giftcard', label: 'Benefits' },
    { path: '#', icon: 'event_busy', label: 'Time Off' },
  ];

  return (
    <aside className="hidden md:flex sticky top-0 h-screen overflow-y-auto p-md gap-sm bg-surface-container-low border-r border-outline-variant flex-col w-72 z-40">
      {/* Profile Header */}
      <div className="flex items-center gap-md px-sm mb-lg">
        <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsZDfKE0jPeosL4QR5Haq26VbttqSY_n4AvrO45K_hv_dBqEV0xz9pUFkjWTBCakw7hJbiLQlj8YEUSlzzEtSKRmbc4uoSaQgG2gM1o0X4aRjfKCJS6y40kpkq1Nxulx5-VmWZBiM2AApVM5hVPtL_qJuQOw6gZmZ4Z28aWHfncl_4NEe3nShO0B362iclrwF5EP4UHRBjxqp2GFbXUQ5NK4Vc-47tSV_ytf5l_FKu__uBUP0CCUk1C7sOONTta0iEtR4s-nAvfiAe"
            alt="Admin"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-headline-md font-headline-md font-black text-primary leading-tight">Admin Console</span>
          <span className="text-label-sm font-label-sm text-on-surface-variant">HR Management • v2.4.0</span>
        </div>
      </div>

      {/* Nav Items */}
      <nav className="flex flex-col gap-xs flex-grow">
        {navItems.map((item) => {
          const active = loc.pathname === item.path;
          return (
            <Link
              key={item.label}
              to={item.path}
              className={`flex items-center gap-md p-md rounded-lg cursor-pointer transition-colors duration-200 ${
                active
                  ? 'bg-primary-container text-on-primary-container font-bold'
                  : 'text-on-surface-variant hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="font-body-md text-body-md">{item.label}</span>
            </Link>
          );
        })}

        <div className="my-md border-t border-outline-variant/30"></div>

        <Link to="#" className="text-on-surface-variant hover:bg-surface-container-high rounded-lg flex items-center gap-md p-md cursor-pointer transition-colors duration-200">
          <span className="material-symbols-outlined">settings</span>
          <span className="font-body-md text-body-md">Settings</span>
        </Link>
      </nav>

      {/* Help Section */}
      <div className="mt-auto bg-primary-fixed-dim/20 rounded-xl p-md">
        <p className="text-label-sm font-label-sm text-primary mb-xs font-bold">Need Help?</p>
        <p className="text-body-sm font-body-sm text-on-surface-variant mb-md">Check out our knowledge base for admin tutorials.</p>
        <button className="w-full py-sm bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-primary-container transition-all">View Docs</button>
      </div>
    </aside>
  );
}

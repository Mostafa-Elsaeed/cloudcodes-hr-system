import { useState } from 'react';

const initialLeaveTypes = [
  { type: 'Sick Leave', from: 'Oct 24', to: 'Oct 26', days: 3, startedBy: 'Employee' },
  { type: 'Annual Vacation', from: 'Sep 10', to: 'Sep 15', days: 6, startedBy: 'Employee' },
  { type: 'Personal Day', from: 'Aug 05', to: 'Aug 05', days: 1, startedBy: 'Employee' },
  { type: 'Remote Work', from: 'Jul 20', to: 'Jul 22', days: 3, startedBy: 'Employee' },
];

function loginUserInfo() {
  // Read from localStorage if set by login page
  try {
    const u = localStorage.getItem('hrUser');
    return u ? JSON.parse(u) : { name: 'Alex Morgan', initials: 'AM', role: 'Employee' };
  } catch {
    return { name: 'Alex Morgan', initials: 'AM', role: 'Employee' };
  }
}

export default function EmployeeDashboard() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [leaves] = useState(initialLeaveTypes);
  const user = loginUserInfo();

  const stats = [
    { label: 'Leave Balance', value: '15 days', icon: 'event_available', color: 'primary' },
    { label: 'Requests Sent', value: leaves.length.toString(), icon: 'send', color: 'secondary' },
    { label: 'Approved', value: '2', icon: 'check_circle', color: 'text-green-700' },
  ];

  return (
    <div className="min-h-screen bg-surface pt-4 pb-24 px-gutter">
      {/* Header */}
      <header className="flex items-center justify-between mb-lg sticky top-0 bg-surface/95 backdrop-blur-sm z-40 py-2">
        <div className="flex items-center gap-sm">
          <button className="p-1 active:scale-95 transition-transform" onClick={() => window.history.back()}>
            <span className="material-symbols-outlined text-2xl text-on-surface">arrow_back</span>
          </button>
          <div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold">Dashboard</h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Welcome back, {user.name.split(' ')[0]}</p>
          </div>
        </div>
        <div className="flex items-center gap-xs">
          <button className="p-2 rounded-full hover:bg-surface-container transition-colors">
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant">notifications</span>
          </button>
          <div className="relative">
            <button
              className="w-9 h-9 bg-primary-container rounded-full flex items-center justify-center"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span className="font-label-md text-label-md text-on-primary-container font-bold">{user.initials}</span>
            </button>
            {isMenuOpen && (
              <div className="absolute right-0 top-12 bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant p-2 min-w-[180px]">
                <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-surface-container font-body-sm text-body-sm flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">settings</span> Settings
                </button>
                <button
                  className="w-full text-left px-3 py-2 rounded-lg hover:bg-surface-container font-body-sm text-body-sm flex items-center gap-2 text-error"
                  onClick={() => { localStorage.removeItem('isLoggedIn'); localStorage.removeItem('hrUser'); window.location.href = '/login'; }}
                >
                  <span className="material-symbols-outlined text-[18px]">logout</span> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-sm mb-lg">
        {stats.map((s) => (
          <div key={s.label} className="bg-surface-container-lowest rounded-xl p-sm flex flex-col items-center shadow-sm border border-outline-variant/50">
            <span className={`material-symbols-outlined text-2xl text-${s.color} mb-xs`}>{s.icon}</span>
            <span className="font-headline-md text-headline-md font-bold">{s.value}</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant text-center">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Recent Leave Requests */}
      <div className="mb-lg">
        <h2 className="font-headline-md text-headline-md font-bold mb-sm">Leave Requests</h2>
        <div className="space-y-sm">
          {leaves.slice(0, 3).map((lv, i) => (
            <LeaveCard key={i} {...lv} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-headline-md text-headline-md font-bold mb-sm">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-sm">
          {[
            { label: 'Request Leave', icon: 'edit_calendar', link: '/request-leave' },
            { label: 'Leave History', icon: 'history', link: '/request-history' },
            { label: 'Attendance', icon: 'badge', link: '#' },
            { label: 'Notifications', icon: 'notifications_active', link: '#' },
          ].map((a, i) => (
            <a key={i} href={a.link} className="flex flex-col items-center gap-xs bg-surface-container-lowest rounded-xl p-md shadow-sm border border-outline-variant/50 active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-[28px] text-primary">{a.icon}</span>
              <span className="font-label-md text-label-md text-on-surface">{a.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

function LeaveCard({ type, from, to, days, status }) {
  const statusClass = status === 'Approved' ? 'status-badge-approved' : status === 'Pending' ? 'status-badge-pending' : 'status-badge-rejected';
  return (
    <div className="request-card bg-surface-container-lowest p-lg rounded-xl border border-outline-variant shadow-sm">
      <div className="flex justify-between items-start">
        <div>
          <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">{type}</span>
          <h3 className="font-title-lg text-title-lg font-bold">{from} - {to}</h3>
        </div>
        <span className={`${statusClass} px-md py-1 rounded-full font-label-sm text-label-sm font-bold`}>{status || 'Approved'}</span>
      </div>
      <div className="flex items-center gap-xs text-on-surface-variant mt-xs">
        <span className="material-symbols-outlined text-[18px]">calendar_today</span>
        <span className="font-body-sm text-body-sm">{days} Days Total</span>
      </div>
    </div>
  );
}

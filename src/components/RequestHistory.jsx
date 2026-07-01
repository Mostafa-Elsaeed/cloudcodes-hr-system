import { useState } from 'react';
import { Link } from 'react-router-dom';

const sampleRequests = [
  { type: 'Sick Leave', from: 'Oct 24', to: 'Oct 26', days: 3, status: 'Pending', appliedOn: 'Oct 20, 2023' },
  { type: 'Annual Vacation', from: 'Sep 10', to: 'Sep 15', days: 6, status: 'Approved', appliedOn: 'Sep 01, 2023', approvedBy: 'Sarah Miller' },
  { type: 'Personal Day', from: 'Aug 05', to: 'Aug 05', days: 1, status: 'Rejected', reason: 'Critical project deadline overlap.', reviewedOn: 'Aug 02, 2023' },
  { type: 'Remote Work', from: 'Jul 20', to: 'Jul 22', days: 3, status: 'Approved', appliedOn: 'Jul 15, 2023', approvedBy: 'HR Team' },
];

export default function RequestHistory() {
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? sampleRequests : sampleRequests.filter(r => r.status.toLowerCase() === filter);

  const statusClass = (s) => {
    if (s === 'Approved') return 'status-badge-approved';
    if (s === 'Pending') return 'status-badge-pending';
    return 'status-badge-rejected';
  };

  return (
    <div className="font-body-md text-on-surface min-h-screen bg-surface">
      {/* Top Navigation */}
      <header className="bg-surface shadow-sm sticky top-0 z-50 flex justify-between items-center px-gutter w-full h-16">
        <div className="flex items-center gap-sm cursor-pointer active:scale-95 transition-transform">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCuc3JkguWwItRZkEZSG1_JjF-RZJTmUGYMvPhe1zMkrWrkkqR7LC-fjYazZ3pGlMWq5cqpWXj4IqgU6HtXS8muwsh7RT8UbgITZ5uO96-KZ1fMGD8oQgEyrGZJ92wGLbtIlpskbX0po7VN6yCU_H35ESwf8J2fcmsZcEetc-ZEzDLMCNhdNdGK3GAuVOYgl2ovmwYSJQkp0CpJcl-Cl6BAY2fTe8Zhz3VK61YADQy_e8ATqJ15ZrTBXcNyrc1nS5tWyPw8KVucXbCz"
              alt="Profile"
            />
          </div>
          <span className="font-title-lg text-title-lg font-bold text-primary">Requests</span>
        </div>
        <div className="flex items-center gap-md">
          <button className="text-primary cursor-pointer active:scale-95 transition-transform">
            <span className="material-symbols-outlined">notifications</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="min-h-[calc(100vh-144px)] pb-32 px-md pt-md">
        {/* Header Section */}
        <div className="mb-lg">
          <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface font-bold">Request History</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant">View and track your leave applications.</p>
        </div>

        {/* Filter Chips */}
        <div className="flex gap-sm overflow-x-auto scroll-container mb-lg pb-xs">
          {[
            { key: 'all', label: 'All Requests' },
            { key: 'pending', label: 'Pending' },
            { key: 'approved', label: 'Approved' },
            { key: 'rejected', label: 'Rejected' },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`whitespace-nowrap px-md py-1.5 rounded-full font-label-md text-label-md transition-all ${
                filter === f.key
                  ? 'bg-primary-container text-on-primary-container'
                  : 'bg-surface-container-high text-on-surface-variant hover:bg-secondary-fixed/30'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Vertical List of Requests */}
        <div className="space-y-md">
          {filtered.length > 0 ? filtered.map((r, i) => (
            <div key={i} className="request-card bg-surface-container-lowest p-lg rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] border border-outline-variant flex flex-col gap-sm">
              <div className="flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">{r.type}</span>
                  <h2 className="font-title-lg text-title-lg font-bold">{r.from} - {r.to}</h2>
                </div>
                <span className={`${statusClass(r.status)} px-md py-1 rounded-full font-label-sm text-label-sm font-bold`}>{r.status}</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant">
                <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                <span className="font-body-sm text-body-sm">{r.days} Days Total</span>
              </div>
              {r.reason && (
                <div className="mt-xs">
                  <p className="font-body-sm text-body-sm text-error mb-xs">Reason: {r.reason}</p>
                </div>
              )}
              <div className="mt-xs pt-md border-t border-outline-variant flex justify-between items-center">
                <span className="font-body-sm text-body-sm text-outline italic">
                  {r.reviewedOn ? `Reviewed on ${r.reviewedOn}` : `Applied on ${r.appliedOn}`}
                  {r.approvedBy && ` by ${r.approvedBy}`}
                </span>
                <button className="text-primary font-label-md text-label-md flex items-center gap-1 active:scale-95 transition-transform">
                  Details <span className="material-symbols-outlined text-[16px]">chevron_right</span>
                </button>
              </div>
            </div>
          )) : (
            <div className="flex flex-col items-center justify-center py-3xl text-center">
              <span className="material-symbols-outlined text-[64px] text-outline-variant mb-md">history_edu</span>
              <h3 className="font-title-lg text-title-lg font-bold text-on-surface">No requests found</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[200px]">You haven't submitted any leave requests yet.</p>
            </div>
          )}
        </div>
      </main>

      {/* Floating Action Button */}
      <Link
        to="/request-leave"
        className="fixed bottom-24 right-md w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg flex items-center justify-center cursor-pointer active:scale-90 transition-transform z-50"
      >
        <span className="material-symbols-outlined text-[28px]">add</span>
      </Link>
    </div>
  );
}

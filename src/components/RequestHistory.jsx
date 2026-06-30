import { useState } from 'react';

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
    <div className="min-h-screen bg-surface pt-2 pb-32">
      {/* Header */}
      <header className="bg-surface-container-lowest border-b border-outline-variant px-gutter py-3 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <button onClick={() => window.history.back()} className="p-1 active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-2xl text-on-surface">arrow_back</span>
            </button>
            <div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold">Request History</h1>
              <p className="font-body-sm text-body-sm text-on-surface-variant">View and track your leave applications</p>
            </div>
          </div>
          <button className="p-2 rounded-full hover:bg-surface-container transition-colors">
            <span className="material-symbols-outlined text-[20px] text-on-surface-variant">notifications</span>
          </button>
        </div>
      </header>

      <div className="px-gutter pt-lg">
        {/* Filter Chips */}
        <div className="flex gap-sm overflow-x-auto scroll-container mb-lg pb-xs">
          {['all', 'pending', 'approved', 'rejected'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`whitespace-nowrap px-md py-1.5 rounded-full font-label-md text-label-md transition-all capitalize ${
                filter === f ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-high text-on-surface-variant hover:bg-secondary-fixed/30'
              }`}
            >
              {f === 'all' ? 'All Requests' : f}
            </button>
          ))}
        </div>

        {/* Requests */}
        <div className="space-y-md">
          {filtered.length > 0 ? filtered.map((r, i) => (
            <div key={i} className="request-card bg-surface-container-lowest p-lg rounded-xl border border-outline-variant shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)]">
              <div className="flex justify-between items-start">
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-primary uppercase tracking-wider">{r.type}</span>
                  <h2 className="font-title-lg text-title-lg font-bold">{r.from} - {r.to}</h2>
                </div>
                <span className={`${statusClass(r.status)} px-md py-1 rounded-full font-label-sm text-label-sm font-bold`}>{r.status}</span>
              </div>
              <div className="flex items-center gap-xs text-on-surface-variant mt-xs">
                <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                <span className="font-body-sm text-body-sm">{r.days} Days Total</span>
              </div>
              {r.reason && (
                <div className="mt-xs">
                  <p className="font-body-sm text-body-sm text-error">Reason: {r.reason}</p>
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
              <h3 className="font-title-lg text-title-lg font-bold">No requests found</h3>
              <p className="font-body-sm text-body-sm text-on-surface-variant max-w-[200px]">No requests match the selected filter.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

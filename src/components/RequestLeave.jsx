import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RequestLeave() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ leaveType: 'Sick Leave', from: '', to: '', reason: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate('/request-history'), 2000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center px-gutter">
        <div className="bg-surface-container-lowest rounded-2xl p-xl shadow-lg border border-outline-variant text-center">
          <span className="material-symbols-outlined text-[64px] text-green-600 mb-md">check_circle</span>
          <h2 className="font-headline-lg text-headline-lg font-bold mb-sm">Leave Submitted!</h2>
          <p className="font-body-md text-body-md text-on-surface-variant">Your request has been sent to HR for review.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface pt-2 pb-24">
      {/* Header */}
      <header className="bg-surface-container-lowest border-b border-outline-variant px-gutter py-3 sticky top-0 z-40">
        <div className="flex items-center gap-sm">
          <button onClick={() => window.history.back()} className="p-1 active:scale-95 transition-transform">
            <span className="material-symbols-outlined text-2xl text-on-surface">arrow_back</span>
          </button>
          <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold">Request Leave</h1>
        </div>
      </header>

      <form className="px-gutter py-lg space-y-lg" onSubmit={handleSubmit}>
        <div className="bg-surface-container-lowest rounded-xl p-lg border border-outline-variant shadow-sm">
          <h2 className="font-title-lg text-title-lg font-bold mb-md flex items-center gap-sm">
            <span className="material-symbols-outlined text-[22px] text-primary">edit_calendar</span>
            Leave Details
          </h2>

          <div className="mb-md">
            <label className="font-label-md text-label-md text-on-surface block mb-xs">Leave Type</label>
            <select
              value={form.leaveType}
              onChange={(e) => setForm({ ...form, leaveType: e.target.value })}
              className="w-full px-md py-3 bg-surface-container-lowest text-body-md font-body-md border border-outline rounded-xl focus:outline-none focus:border-2 focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              <option>Sick Leave</option>
              <option>Annual Vacation</option>
              <option>Personal Day</option>
              <option>Remote Work</option>
              <option>Maternity/Paternity</option>
              <option>Compensatory Leave</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-sm mb-md">
            <div>
              <label className="font-label-md text-label-md text-on-surface block mb-xs">From</label>
              <input type="date" value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })}
                className="w-full px-md py-3 bg-surface text-body-md font-body-md border border-outline rounded-xl focus:outline-none focus:border-2 focus:border-primary" required />
            </div>
            <div>
              <label className="font-label-md text-label-md text-on-surface block mb-xs">To</label>
              <input type="date" value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })}
                className="w-full px-md py-3 bg-surface text-body-md font-body-md border border-outline rounded-xl focus:outline-none focus:border-2 focus:border-primary" required />
            </div>
          </div>

          <div className="mb-md">
            <label className="font-label-md text-label-md text-on-surface block mb-xs">Duration (Days)</label>
            <div className="flex items-center gap-md">
              <button type="button" onClick={() => {
                const d = form.from && form.to ? Math.max(1, Math.ceil((new Date(form.to) - new Date(form.from)) / 86400000) + 1) : 1;
                setForm({ ...form, leaveType: form.leaveType });
              }} className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center">
                <span className="font-headline-lg text-headline-lg text-on-primary-container font-bold">1</span>
              </button>
              <span className="font-body-md text-body-md text-on-surface-variant">Day(s) calculated from dates</span>
            </div>
          </div>

          <div>
            <label className="font-label-md text-label-md text-on-surface block mb-xs">Reason (Optional)</label>
            <textarea
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
              rows={3}
              placeholder="Brief explanation for your leave request..."
              className="w-full px-md py-3 bg-surface text-body-md font-body-md border border-outline rounded-xl focus:outline-none focus:border-2 focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none"
            />
          </div>
        </div>

        <button type="submit" className="w-full py-3 bg-primary text-on-primary rounded-xl font-title-lg text-title-lg font-medium hover:bg-primary/90 active:scale-95 transition-all shadow-md">
          Submit Request
        </button>
      </form>
    </div>
  );
}

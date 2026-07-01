import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function RequestLeave() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ leaveType: 'annual', from: '', to: '', reason: '' });
  const [duration, setDuration] = useState('0 days');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (form.from && form.to) {
      const start = new Date(form.from);
      const end = new Date(form.to);
      if (end < start) {
        setDuration('Invalid range');
      } else {
        const diffTime = Math.abs(end - start);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
        setDuration(`${diffDays} day${diffDays > 1 ? 's' : ''}`);
      }
    } else {
      setDuration('0 days');
    }
  }, [form.from, form.to]);

  // Set min date to today
  const today = new Date().toISOString().split('T')[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        navigate('/request-history');
      }, 2000);
    }, 1500);
  };

  return (
    <div className="bg-surface text-on-surface font-body-md min-h-screen flex flex-col items-center">
      {/* Top App Bar */}
      <header className="sticky top-0 w-full bg-surface shadow-sm flex justify-between items-center px-gutter h-16 z-30">
        <div className="flex items-center gap-md">
          <button onClick={() => window.history.back()} className="material-symbols-outlined cursor-pointer active:scale-95 transition-transform text-on-surface-variant">
            arrow_back
          </button>
          <h1 className="font-title-lg text-title-lg font-bold text-primary">New Leave Request</h1>
        </div>
        <div className="flex items-center gap-md">
          <span className="material-symbols-outlined text-on-surface-variant cursor-pointer active:scale-95 transition-transform">help_outline</span>
        </div>
      </header>

      <main className="w-full max-w-md px-gutter pt-lg pb-3xl flex-grow overflow-y-auto">
        {/* Summary Card / Balance */}
        <section className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant mb-lg">
          <div className="flex justify-between items-center mb-md">
            <h2 className="font-title-lg text-title-lg text-on-surface">Available Balance</h2>
            <span className="bg-primary-container text-on-primary-container text-label-md font-label-md px-sm py-xs rounded-full">Annual</span>
          </div>
          <div className="flex items-baseline gap-xs">
            <span className="text-4xl font-bold text-primary">18.5</span>
            <span className="text-on-surface-variant font-body-md">Days remaining</span>
          </div>
        </section>

        {/* Leave Form */}
        <form className="space-y-lg" id="leaveRequestForm" onSubmit={handleSubmit}>
          {/* Leave Type Dropdown */}
          <div className="space-y-sm">
            <label className="block font-label-md text-label-md text-on-surface-variant ml-1" htmlFor="leave_type">Leave Type</label>
            <div className="relative">
              <select
                className="w-full h-14 pl-lg pr-xl rounded-xl border border-outline-variant bg-surface-container-lowest font-body-md text-on-surface appearance-none focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                id="leave_type"
                value={form.leaveType}
                onChange={(e) => setForm({ ...form, leaveType: e.target.value })}
              >
                <option value="annual">Annual Leave</option>
                <option value="sick">Sick Leave</option>
                <option value="casual">Casual Leave</option>
              </select>
              <span className="material-symbols-outlined absolute right-4 top-4 text-on-surface-variant pointer-events-none">expand_more</span>
            </div>
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-2 gap-md">
            <div className="space-y-sm">
              <label className="block font-label-md text-label-md text-on-surface-variant ml-1" htmlFor="start_date">Start Date</label>
              <div className="relative">
                <input
                  className="w-full h-14 pl-12 pr-4 rounded-xl border border-outline-variant bg-surface-container-lowest font-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  id="start_date"
                  type="date"
                  min={today}
                  value={form.from}
                  onChange={(e) => setForm({ ...form, from: e.target.value })}
                  required
                />
                <span className="material-symbols-outlined absolute left-4 top-4 text-primary">calendar_today</span>
              </div>
            </div>
            <div className="space-y-sm">
              <label className="block font-label-md text-label-md text-on-surface-variant ml-1" htmlFor="end_date">End Date</label>
              <div className="relative">
                <input
                  className="w-full h-14 pl-12 pr-4 rounded-xl border border-outline-variant bg-surface-container-lowest font-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                  id="end_date"
                  type="date"
                  min={today}
                  value={form.to}
                  onChange={(e) => setForm({ ...form, to: e.target.value })}
                  required
                />
                <span className="material-symbols-outlined absolute left-4 top-4 text-primary">calendar_month</span>
              </div>
            </div>
          </div>

          {/* Estimated Duration Info */}
          <div className="bg-surface-container-high/40 rounded-lg p-md flex items-center gap-md border border-dashed border-outline-variant">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Estimated duration: <span className={`font-bold ${duration === 'Invalid range' ? 'text-error' : 'text-on-surface'}`}>{duration}</span>
            </p>
          </div>

          {/* Reason Text Area */}
          <div className="space-y-sm">
            <label className="block font-label-md text-label-md text-on-surface-variant ml-1" htmlFor="reason">Reason for Request</label>
            <textarea
              className="w-full p-lg rounded-xl border border-outline-variant bg-surface-container-lowest font-body-md text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
              id="reason"
              rows={4}
              placeholder="Briefly describe the purpose of your leave..."
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
            ></textarea>
          </div>

          {/* Attachment */}
          <div className="pt-sm">
            <button type="button" className="flex items-center gap-sm text-primary font-label-md text-label-md hover:bg-primary/5 px-4 py-2 rounded-lg transition-colors">
              <span className="material-symbols-outlined">attach_file</span>
              Attach Document (e.g., Medical Note)
            </button>
          </div>
        </form>
      </main>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 w-full bg-surface border-t border-outline-variant/30 p-lg max-w-md mx-auto left-1/2 -translate-x-1/2 z-40">
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || isSuccess}
          className={`w-full h-14 rounded-xl font-bold font-title-lg flex justify-center items-center gap-md cursor-pointer active:scale-95 transition-all shadow-md hover:brightness-110 ${
            isSuccess
              ? 'bg-secondary-container text-on-secondary-container'
              : 'bg-primary-container text-on-primary-container'
          } ${(isSubmitting || isSuccess) ? 'opacity-80 pointer-events-none' : ''}`}
        >
          {isSubmitting ? (
            <>
              <span className="material-symbols-outlined animate-spin">progress_activity</span>
              Processing...
            </>
          ) : isSuccess ? (
            <>
              <span className="material-symbols-outlined">check_circle</span>
              Request Sent!
            </>
          ) : (
            <>
              Submit Request
              <span className="material-symbols-outlined">send</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

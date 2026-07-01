import { useState, useEffect, useRef } from 'react';

function loginUserInfo() {
  try {
    const u = localStorage.getItem('hrUser');
    return u ? JSON.parse(u) : { name: 'Alex Morgan', initials: 'AM', role: 'Employee' };
  } catch {
    return { name: 'Alex Morgan', initials: 'AM', role: 'Employee' };
  }
}

export default function EmployeeDashboard() {
  const user = loginUserInfo();
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [seconds, setSeconds] = useState(15735); // 4h 22m 15s preset for demo
  const timerRef = useRef(null);

  useEffect(() => {
    if (isClockedIn) {
      timerRef.current = setInterval(() => setSeconds(s => s + 1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isClockedIn]);

  const formatTime = (s) => {
    const h = Math.floor(s / 3600).toString().padStart(2, '0');
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${h}:${m}:${sec}`;
  };

  const toggleClock = () => setIsClockedIn(!isClockedIn);

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen pb-24">
      {/* Top App Bar */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-md shadow-sm h-16 flex justify-between items-center px-gutter">
        <div className="flex items-center gap-md">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/20">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOSojJRuR8TMtHLA85Z_A_eYa_fuVJMwKjrAkyOvj-NBKasMEfclaDswyeLGkxgYY06GqL7OEokcLTUKycXJsRNZNBSuIjr7z1OcFogPOXLj3dnrIcyBNxNdZ4x22aYl2IujChu0lCpTwiph7Q5tGeEU8FkWdSUbNDpkJAXQoSpuPWzHI5J3KQ99cH_tz8t5jKnGZt6jO5KNRZNCii0rKSkosZ_i4J2wUBK-DDqpLpd-5HaCyz2ew9tww_-rZtOPfpmQasen7H8g_m"
              alt="Profile"
            />
          </div>
          <div>
            <p className="font-label-sm text-label-sm text-on-surface-variant leading-none">Welcome back,</p>
            <h1 className="font-title-lg text-title-lg font-bold text-primary">{user.name}</h1>
          </div>
        </div>
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-high transition-colors text-on-surface cursor-pointer active:scale-95">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      </header>

      <main className="pt-20 px-gutter space-y-lg">
        {/* Hero: Clock In/Out Section */}
        <section className="mt-4">
          <div
            className={`relative overflow-hidden p-lg rounded-3xl shadow-lg transition-all duration-500 ${
              isClockedIn
                ? 'bg-inverse-surface text-inverse-on-surface ring-4 ring-secondary/30'
                : 'bg-primary-container text-on-primary-container'
            }`}
          >
            {/* Background Decoration */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 flex flex-col items-center text-center space-y-md">
              {isClockedIn ? (
                <div>
                  <p className="font-label-md text-label-md opacity-80 uppercase tracking-widest">Current Shift Duration</p>
                  <h2 className="font-display-lg text-display-lg font-black mt-1">{formatTime(seconds)}</h2>
                </div>
              ) : (
                <div>
                  <p className="font-label-md text-label-md opacity-80 uppercase tracking-widest">Ready to Start?</p>
                  <h2 className="font-headline-lg-mobile text-headline-lg-mobile font-bold mt-1">Not Clocked In</h2>
                </div>
              )}
              <button
                onClick={toggleClock}
                className="w-full py-4 bg-white text-primary font-bold rounded-2xl shadow-md hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-sm"
              >
                <span className="material-symbols-outlined" style={isClockedIn ? { color: '#ef4444' } : {}}>
                  {isClockedIn ? 'stop' : 'play_arrow'}
                </span>
                <span>{isClockedIn ? 'Clock Out' : 'Clock In Now'}</span>
              </button>
              <p className="font-label-sm text-label-sm opacity-70">Shift: 09:00 AM - 05:00 PM • Tech Hub HQ</p>
            </div>
          </div>
        </section>

        {/* Bento Grid Section */}
        <section className="grid grid-cols-2 gap-md">
          {/* Vacation Days Widget */}
          <div className="col-span-2 glass-card p-lg rounded-3xl flex flex-col justify-between h-40 relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-xs text-secondary mb-1">
                <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                <span className="font-label-md text-label-md">Vacation Balance</span>
              </div>
              <div className="flex items-baseline gap-xs">
                <span className="font-headline-lg-mobile text-headline-lg-mobile font-bold text-on-surface">12</span>
                <span className="font-body-md text-body-md text-on-surface-variant">Days Remaining</span>
              </div>
            </div>
            <div className="w-full bg-surface-container h-2 rounded-full mt-4 overflow-hidden">
              <div className="bg-secondary h-full rounded-full w-[60%]"></div>
            </div>
            <p className="font-label-sm text-label-sm text-on-surface-variant mt-2">Next leave: Dec 20 (3 days)</p>
            {/* Atmospheric background element */}
            <div className="absolute right-0 bottom-0 opacity-10 translate-x-4 translate-y-4">
              <span className="material-symbols-outlined text-[120px]" style={{ fontVariationSettings: "'FILL' 1" }}>beach_access</span>
            </div>
          </div>

          {/* Quick Actions Grid */}
          <div className="col-span-2">
            <h3 className="font-title-lg text-title-lg font-bold text-on-surface mb-md px-1">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-md">
              {[
                { icon: 'event_note', label: 'Request Leave', href: '/request-leave', color: 'secondary' },
                { icon: 'receipt_long', label: 'View Payslip', href: '#', color: 'tertiary' },
                { icon: 'how_to_reg', label: 'Attendance', href: '#', color: 'primary' },
                { icon: 'person', label: 'Profile', href: '#', color: 'on-surface-variant' },
              ].map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  className="glass-card p-md rounded-2xl flex flex-col items-start gap-sm group transition-all active:scale-95"
                >
                  <div className={`w-12 h-12 bg-${action.color}/10 text-${action.color} rounded-xl flex items-center justify-center group-hover:bg-${action.color} group-hover:text-white transition-colors`}>
                    <span className="material-symbols-outlined">{action.icon}</span>
                  </div>
                  <span className="font-label-md text-label-md text-on-surface">{action.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Recent Activity Card */}
          <div className="col-span-2 glass-card p-lg rounded-3xl">
            <div className="flex justify-between items-center mb-md">
              <h3 className="font-label-md text-label-md font-bold text-on-surface uppercase tracking-wider">Recent Activity</h3>
              <a href="/request-history">
                <span className="material-symbols-outlined text-on-surface-variant cursor-pointer">arrow_forward</span>
              </a>
            </div>
            <div className="space-y-md">
              <div className="flex items-center gap-md">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <div className="flex-1">
                  <p className="font-body-md text-body-md text-on-surface leading-tight">Clock In successful</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Today, 08:58 AM</p>
                </div>
              </div>
              <div className="flex items-center gap-md">
                <div className="w-2 h-2 rounded-full bg-secondary"></div>
                <div className="flex-1">
                  <p className="font-body-md text-body-md text-on-surface leading-tight">Payslip available for download</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Yesterday, 04:15 PM</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

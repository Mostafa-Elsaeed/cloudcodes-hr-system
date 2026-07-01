import { useState } from 'react';
import AdminSidebar from './AdminSidebar';

const leaveRequests = [
  {
    name: 'Marcus Chen', role: 'Product Designer', type: 'Sabbatical', typeBg: 'bg-secondary-container/10 text-secondary',
    dates: 'Nov 12 - Nov 18', days: '5 Work Days',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAXUKB35gR4K8DZkwRvnRqyW_iMVwPPwzEPUIOvzsw045avdeltEWSc4bfyDM4aMl1lGJi4EqyMgspErhu3CiHPRxAffu2jUoq2ZnjqTK_0LVu60Iz8f89rYJEDQrEgf65vbVpMv8tR4xUrGEnuw6CsHVoEDr8Hiw0gGBUkhH9wuca3OtHqy_vc8CPDgFBoclAOnxVVqHXnxbtaFaJqFl2oryLpeo0wuxKoaq1iGexgJTUb7AKLbr_Ke4wzPxGFsTUqJddgaZ9X51WE',
  },
  {
    name: 'Laila Ibrahim', role: 'Sr. Engineer', type: 'Vacation', typeBg: 'bg-tertiary-fixed/30 text-tertiary',
    dates: 'Oct 28 - Oct 31', days: '4 Work Days',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkdcUuuVZ-xWpOgpN1F2i8gN2Lr7GSEr8Z8C4bpfSNI37MJZxJ78db2dM9rHUSU9XgefJX4mZHDSAwPBRaJS0QQSvtWD4DL9VZwrjQUoqbvh6Pv6Vz0GVx9JSJ-jPnQOWaWcww22MnPpVgRUTFN0aHg8IoBtI8VVJlYTSiklpOiFiVqIvk_10AfdAnLR2Q16cM8taUXY6g-qJLpNhLz286hCTnBFHMgzZn5ZPlBB7C1K2Bc-hjfaS1f0PaiP7rJqPWHY1sQOrRbITW',
  },
  {
    name: 'Stephen Miller', role: 'Account Manager', type: 'Sick Leave', typeBg: 'bg-primary-container/10 text-primary',
    dates: 'Oct 24 - Oct 25', days: '2 Work Days',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxG3MY2L8iszhwSwNTGi4UyQMy8NAT5ncN-soAws-YyfjWJ-66rXoweT2C5kWhqJzKKD3dcABKAJB6VF9K6eo1tlY5MEWLM8dtztfpvy5UILdJhX-xUPOPV2vLJEHucMz5k1n9jTJkjAWHGagALxjAbkBAbYN5W-ns7aWcqL84yB_n4SnfvKdFrpuxiCeVjBxBbqXTTVWV7_Y8PaJJg1Q1GWLsTpXfEnaq-S-qLlmleyLlHfx_no7xtHH9oIebqCcXrer7ziYHOP62',
  },
];

const scheduleEvents = [
  { title: 'Payroll Finalization', time: '10:00 AM - 11:30 AM', color: 'bg-secondary-container/10 text-secondary' },
  { title: 'Onboarding: Jane Doe', time: '02:00 PM - 03:00 PM', color: 'bg-primary-container/10 text-primary' },
  { title: 'Policy Review', time: '04:30 PM - 05:00 PM', color: 'bg-tertiary-fixed/30 text-tertiary' },
];

export default function AdminOverview() {
  const [requests, setRequests] = useState(leaveRequests);
  const [toast, setToast] = useState(false);

  const handleAction = (index) => {
    setToast(true);
    setTimeout(() => {
      setRequests(prev => prev.filter((_, i) => i !== index));
      setTimeout(() => setToast(false), 1500);
    }, 500);
  };

  return (
    <div className="bg-background text-on-surface font-body-md overflow-hidden h-screen flex">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col h-screen overflow-hidden">
        {/* Top App Bar */}
        <header className="flex justify-between items-center w-full px-xl h-20 bg-surface shadow-sm sticky top-0 z-10">
          <div className="flex items-center gap-md flex-grow">
            <div className="relative max-w-md w-full flex items-center group">
              <span className="material-symbols-outlined absolute left-md text-on-surface-variant group-focus-within:text-primary transition-colors">search</span>
              <input
                className="w-full h-10 pl-12 pr-md bg-surface-container-low border border-outline-variant rounded-full font-body-sm text-body-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                placeholder="Search employees, files, or tasks..."
                type="text"
              />
            </div>
          </div>
          <div className="flex items-center gap-lg">
            <button className="text-on-surface-variant hover:text-primary transition-all duration-300 flex items-center gap-sm">
              <span className="material-symbols-outlined">file_download</span>
              <span className="font-label-md text-label-md hidden sm:inline">Export Data</span>
            </button>
            <div className="h-6 w-[1px] bg-outline-variant"></div>
            <div className="flex items-center gap-md cursor-pointer active:scale-95 transition-transform">
              <div className="relative">
                <span className="material-symbols-outlined text-on-surface-variant">notifications</span>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-error rounded-full border-2 border-surface"></div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-grow overflow-y-auto p-lg lg:p-xl space-y-xl hide-scrollbar">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-md">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight">Workforce Insights</h1>
              <p className="text-on-surface-variant font-body-md text-body-md mt-xs">Real-time pulse of your organization's productivity and needs.</p>
            </div>
            <div className="flex gap-sm">
              <button className="px-md py-sm rounded-lg border border-outline-variant font-label-md text-label-md text-on-surface-variant hover:bg-surface-container transition-colors">Calendar</button>
              <button className="px-md py-sm rounded-lg bg-primary text-on-primary font-label-md text-label-md shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">Add Employee</button>
            </div>
          </div>

          {/* Metrics Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
            {/* Card 1: Total Employees */}
            <div className="bg-surface-container-lowest rounded-xl p-lg shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05)] border border-outline-variant/30 group hover:border-primary/30 transition-colors">
              <div className="flex justify-between items-start mb-md">
                <div className="w-12 h-12 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-all">
                  <span className="material-symbols-outlined">group</span>
                </div>
                <span className="text-green-600 bg-green-50 px-sm py-1 rounded-full text-label-sm font-label-sm flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">trending_up</span> 4%
                </span>
              </div>
              <p className="text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">Total Employees</p>
              <h2 className="text-headline-lg font-headline-lg text-on-surface mt-xs">1,284</h2>
            </div>
            {/* Card 2: Currently Clocked In */}
            <div className="bg-surface-container-lowest rounded-xl p-lg shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05)] border border-outline-variant/30 group hover:border-secondary/30 transition-colors">
              <div className="flex justify-between items-start mb-md">
                <div className="w-12 h-12 rounded-xl bg-secondary-container/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-all">
                  <span className="material-symbols-outlined">schedule</span>
                </div>
                <span className="text-on-surface-variant bg-surface-container px-sm py-1 rounded-full text-label-sm font-label-sm">Active Now</span>
              </div>
              <p className="text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">Currently Clocked In</p>
              <h2 className="text-headline-lg font-headline-lg text-on-surface mt-xs">942 <span className="text-body-md font-normal text-on-surface-variant">/ 1,284</span></h2>
            </div>
            {/* Card 3: Pending Requests */}
            <div className="bg-surface-container-lowest rounded-xl p-lg shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05)] border border-outline-variant/30 group hover:border-tertiary-container transition-colors">
              <div className="flex justify-between items-start mb-md">
                <div className="w-12 h-12 rounded-xl bg-tertiary-fixed/30 flex items-center justify-center text-tertiary group-hover:bg-tertiary group-hover:text-on-tertiary transition-all">
                  <span className="material-symbols-outlined">pending_actions</span>
                </div>
                <span className="text-error bg-error-container/40 px-sm py-1 rounded-full text-label-sm font-label-sm">Action Needed</span>
              </div>
              <p className="text-on-surface-variant font-label-md text-label-md uppercase tracking-wider">Pending Requests</p>
              <h2 className="text-headline-lg font-headline-lg text-on-surface mt-xs">12</h2>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-lg items-start">
            {/* Leave Approvals Queue */}
            <section className="lg:col-span-8 bg-surface-container-lowest rounded-xl shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05)] border border-outline-variant/30 overflow-hidden">
              <div className="p-lg flex justify-between items-center border-b border-outline-variant/30">
                <h3 className="font-title-lg text-title-lg text-on-surface">Leave Approvals Queue</h3>
                <a className="text-primary font-label-md text-label-md hover:underline" href="/request-history">View All Requests</a>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-surface-container-low">
                      <th className="px-lg py-md text-left font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Employee</th>
                      <th className="px-lg py-md text-left font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Type</th>
                      <th className="px-lg py-md text-left font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Duration</th>
                      <th className="px-lg py-md text-right font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/30">
                    {requests.map((req, i) => (
                      <tr key={i} className="hover:bg-surface-container-low transition-colors group">
                        <td className="px-lg py-lg">
                          <div className="flex items-center gap-md">
                            <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-high">
                              <img className="w-full h-full object-cover" src={req.avatar} alt={req.name} />
                            </div>
                            <div>
                              <p className="font-body-md text-body-md font-bold text-on-surface">{req.name}</p>
                              <p className="text-label-sm font-label-sm text-on-surface-variant">{req.role}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-lg py-lg">
                          <span className={`${req.typeBg} px-sm py-1 rounded-full text-label-sm font-label-sm`}>{req.type}</span>
                        </td>
                        <td className="px-lg py-lg">
                          <p className="text-body-sm font-body-sm text-on-surface">{req.dates}</p>
                          <p className="text-label-sm font-label-sm text-on-surface-variant">{req.days}</p>
                        </td>
                        <td className="px-lg py-lg text-right">
                          <div className="flex justify-end gap-sm">
                            <button
                              onClick={() => handleAction(i)}
                              className="w-9 h-9 rounded-lg bg-green-50 text-green-600 border border-green-200 flex items-center justify-center hover:bg-green-600 hover:text-white transition-all shadow-sm active:scale-90"
                            >
                              <span className="material-symbols-outlined text-[20px]">check</span>
                            </button>
                            <button
                              onClick={() => handleAction(i)}
                              className="w-9 h-9 rounded-lg bg-red-50 text-error border border-red-200 flex items-center justify-center hover:bg-error hover:text-white transition-all shadow-sm active:scale-90"
                            >
                              <span className="material-symbols-outlined text-[20px]">close</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {requests.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-lg py-xl text-center text-on-surface-variant">
                          <span className="material-symbols-outlined text-[48px] text-outline-variant mb-sm block mx-auto">task_alt</span>
                          <p className="font-body-md">All requests have been processed!</p>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Sidebar Content */}
            <aside className="lg:col-span-4 space-y-lg">
              {/* Organizational Health Card */}
              <div className="bg-primary-container text-on-primary rounded-xl p-lg shadow-lg relative overflow-hidden group">
                <div className="relative z-10">
                  <h3 className="font-title-lg text-title-lg mb-sm">Organizational Health</h3>
                  <p className="text-body-sm text-on-primary-container/80 mb-lg">Your team attendance is 12% higher than last month. Great job!</p>
                  <button className="w-full py-sm bg-white text-primary rounded-lg font-label-md text-label-md hover:bg-primary-fixed transition-colors">Generate Report</button>
                </div>
                {/* Abstract Background Decoration */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full group-hover:scale-125 transition-transform duration-700"></div>
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/5 rounded-full group-hover:scale-110 transition-transform duration-500"></div>
              </div>

              {/* Today's Schedule */}
              <div className="bg-surface-container-lowest rounded-xl p-lg shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.05)] border border-outline-variant/30">
                <div className="flex justify-between items-center mb-md">
                  <h3 className="font-title-lg text-title-lg text-on-surface">Today's Schedule</h3>
                  <span className="text-label-sm font-label-sm text-primary">3 Events</span>
                </div>
                <div className="space-y-md">
                  {scheduleEvents.map((event, i) => (
                    <div key={i} className="flex items-start gap-md">
                      <div className={`w-10 h-10 shrink-0 ${event.color} rounded-lg flex flex-col items-center justify-center`}>
                        <span className="text-[10px] uppercase font-bold">Oct</span>
                        <span className="text-sm font-black">24</span>
                      </div>
                      <div>
                        <p className="font-body-md text-body-md font-bold text-on-surface">{event.title}</p>
                        <p className="text-label-sm font-label-sm text-on-surface-variant">{event.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Status Widget */}
              <div className="bg-surface-container-high/30 border border-dashed border-outline-variant rounded-xl p-lg flex items-center justify-between">
                <div>
                  <p className="text-label-sm font-label-sm text-on-surface-variant">System Status</p>
                  <p className="font-title-lg text-title-lg text-on-surface font-bold">Operational</p>
                </div>
                <div className="relative flex items-center justify-center">
                  <svg className="w-12 h-12 rotate-[-90deg]">
                    <circle className="text-outline-variant/30" cx="24" cy="24" fill="none" r="20" stroke="currentColor" strokeWidth="4"></circle>
                    <circle className="text-primary" cx="24" cy="24" fill="none" r="20" stroke="currentColor" strokeDasharray="125.6" strokeDashoffset="25.12" strokeWidth="4"></circle>
                  </svg>
                  <span className="absolute text-[10px] font-bold text-primary">80%</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {/* Toast Notification */}
      <div className={`fixed bottom-lg right-lg bg-inverse-surface text-inverse-on-surface px-lg py-md rounded-xl shadow-2xl flex items-center gap-md transition-transform duration-300 z-50 pointer-events-none ${toast ? 'translate-y-0' : 'translate-y-24'}`}>
        <span className="material-symbols-outlined text-green-400">check_circle</span>
        <p className="font-label-md text-label-md">Action processed successfully</p>
      </div>
    </div>
  );
}

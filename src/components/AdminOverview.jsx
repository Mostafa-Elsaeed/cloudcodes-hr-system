export default function AdminOverview() {
  const heartRateData = [65, 72, 68, 70, 75, 69, 73, 71, 74, 67, 70, 76];

  return (
    <div className="min-h-screen bg-surface pt-2 pb-24">
      <header className="bg-surface-container-lowest border-b border-outline-variant px-gutter py-3 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <button onClick={() => window.history.back()} className="p-1 active:scale-95 transition-transform">
              <span className="material-symbols-outlined text-2xl text-on-surface">arrow_back</span>
            </button>
            <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold">Admin Overview</h1>
          </div>
          <div className="flex items-center gap-xs">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-primary-container border-2 border-surface-container-lowest flex items-center justify-center">
                <span className="font-label-sm text-label-sm text-on-primary-container font-bold">HR</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-secondary-container border-2 border-surface-container-lowest flex items-center justify-center">
                <span className="font-label-sm text-label-sm text-on-secondary-container font-bold">IT</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[20px] text-on-surface font-bold">more_vert</span>
          </div>
        </div>
      </header>

      <div className="px-gutter py-lg space-y-lg">
        {/* Health Scores */}
        <div className="grid grid-cols-3 gap-sm">
          {[
            { label: 'Hired', value: '120', sub: 'Total employees', color: 'bg-primary-container', textColor: 'text-on-primary-container' },
            { label: 'Active', value: '108', sub: 'Currently active', color: 'bg-green-100', textColor: 'text-green-800' },
            { label: 'On Leave', value: '12', sub: 'Currently away', color: 'bg-red-100', textColor: 'text-red-800' },
          ].map((s, i) => (
            <div key={i} className={`${s.color} rounded-xl p-md shadow-sm`}>
              <span className={`font-headline-md ${s.textColor} font-bold sticky-isolated`}>{s.value}</span>
              <span className={`font-label-sm ${s.textColor}/80 block`}>{s.label}</span>
              <span className={`font-body-sm ${s.textColor}/70`}>{s.sub}</span>
            </div>
          ))}
        </div>

        {/* Health Level Chart */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden">
          <h2 className="font-title-lg text-title-lg font-bold p-lg border-b border-outline-variant">Health Level</h2>
          <div className="flex items-end justify-center gap-xs h-32 p-lg bg-surface-container/50">
            {[40, 60, 45, 80, 55, 70, 90, 65, 75, 50].map((h, i) => (
              <div key={i} className="flex flex-col items-center gap-xs flex-1">
                <div className="w-full bg-gradient-to-t from-primary to-primary-container rounded-t-md transition-all" style={{ height: `${h}%` }} />
              </div>
            ))}
          </div>
          <div className="flex justify-around px-gutter pb-sm">
            <span className="font-label-sm text-label-sm text-on-surface-variant">Jan</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Feb</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Mar</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Apr</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant">May</span>
          </div>
          <div className="px-gutter pb-lg">
            <div className="flex items-center justify-between">
              <span className="font-body-sm text-body-sm text-on-surface">Healthy +</span>
              <span className="font-body-sm text-body-sm text-on-surface-variant">Total Active: 108</span>
            </div>
            <div className="w-full h-2 bg-surface-container rounded-full mt-xs">
              <div className="w-[70%] h-full bg-primary rounded-full" />
            </div>
          </div>
        </div>

        {/* Heart Rate */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-lg border-b border-outline-variant">
            <div>
              <h2 className="font-title-lg text-title-lg font-bold">Employee Heart Rate</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant">Average Sprints / day</p>
            </div>
            <div className="flex items-center gap-xs bg-green-50 text-green-700 px-sm py-1 rounded-full">
              <span className="material-symbols-outlined text-[14px]">trending_up</span>
              <span className="font-label-md text-label-sm font-bold">+15%</span>
            </div>
          </div>
          <div className="p-lg">
            <div className="flex items-end justify-between gap-1 h-24 mb-md">
              {heartRateData.map((v, i) => (
                <div key={i} className="flex-1 bg-gradient-to-t from-primary to-primary-container rounded-t opacity-80" style={{ height: `${(v / 80) * 100}%` }} />
              ))}
            </div>
            <div className="flex justify-between items-center">
              <span className="font-body-md text-body-md text-on-surface">Period: 5 hours</span>
              <span className="material-symbols-outlined text-[20px] text-primary">more_horiz</span>
            </div>
          </div>
        </div>

        {/* Employee Feed */}
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden">
          <div className="p-lg border-b border-outline-variant">
            <h2 className="font-title-lg text-title-lg font-bold">Employee Feed</h2>
          </div>
          <div className="divide-y divide-outline-variant/50">
            {['Sarah Miller', 'James Wilson', 'Alex Morgan', 'Emily Chen'].map((name, i) => (
              <div key={i} className="flex items-center gap-md p-md hover:bg-surface-container transition-colors">
                <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center shrink-0">
                  <span className="font-label-md text-label-md text-on-primary-container font-bold">{name.split(' ').map(n => n[0]).join('')}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-body-md text-body-md text-on-surface truncate">{name}</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant truncate">
                    {['Completed onboarding', 'Submitted leave request', 'Updated profile', 'Clock in at 9:00 AM'][i]}
                  </p>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant whitespace-nowrap">
                  {['2h ago', '3h ago', '5h ago', '1d ago'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

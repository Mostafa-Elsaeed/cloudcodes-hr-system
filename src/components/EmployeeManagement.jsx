import { useState } from 'react';
import AdminSidebar from './AdminSidebar';

const initialEmployees = [
  { id: 1, name: 'Elena Rodriguez', role: 'Product Design', email: 'elena.r@company.com', status: 'Active', joined: 'Jan 12, 2021', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBBd9oVH9Gg0aQjOntw4A2PrJ1wGg4vUa1tGWmo-zwgZX0pMcfI8sQ8bj93aHeoCMrOqPjCbZ7aBGZ1CCPpZ6xPVev_Th9l2WGbGOilO3LvkQTV7m09F-PlkkQJcLUXtRLd9AyPXMIDezyGAN5IZ7D-ZIjs6Z6_ANEiYIMewb559py41hzUzXPYGzoz-fXtrBz85WBwVpvqR_hEP5HvmTzX12lQzTNAxOvfhbpGR-Gf36XAry6hFNvmLs0_QaVvMkK7wE7FNpsBqgjS' },
  { id: 2, name: 'Marcus Chen', role: 'Engineering', email: 'm.chen@company.com', status: 'Away', joined: 'Mar 05, 2022', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMNC8XYySH-wSTAWurf-Rmn4BGzYns77bvuMj7biCSiVVbiNXemdrz-MgNBg2o7kDOPwKRwk9fKOquvuUNvy5W1SoSxWdaqGnvle0uUC_CTviqZjwDLtAOuWR0e7SqIbLUXFZKjIrdqAtreOVbMi8XpHcVHk1FH4BICZSy7kV_JsE67lYFuJLGeTxbmDtRW1_OicrWdnbGU-vdCanR9GWaaTusQrPVOlDR3OQicXdcn6wSF9S0afJEstBdQSe1dQUn8yakQFUmmmzN' },
  { id: 3, name: 'Sarah Jenkins', role: 'Human Resources', email: 's.jenkins@company.com', status: 'Active', joined: 'Oct 19, 2019', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6cEdJrPiL9LKizcQ96XQDlSB4MBZ9Ie1sau0wLirPvXyOC6dd3UrJlKs7ciFZTn8MPiRwSK5outVSwswZRa-qyYGK1YElV9-PeheToCeVSEj8r8SRI1Eiuaci3uo5U912hpcLzw-ESocT56eVz1V7gsLzk0HGem8p07mLfhFpqUQ5K6uYBjGVti85nowGV89PrFqaf0weYYtaadtgEWV9zM8hTAN3Xz-v2aHFJCoSUmDZcoWLTiqRLCisk004Sri_SpFd1ytN4BiA' },
  { id: 4, name: 'Aravind Sharma', role: 'Marketing', email: 'aravind.s@company.com', status: 'Active', joined: 'Jul 28, 2023', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCO6Lh1zFJ8rOMG0p8ayj5xDRDEqKfMZGT_3qfB2O5Ge4dx8WK_ZF3Z59t-blHGmrEFeD9KxGcbWff3484GjO5YFKpIOLFInaBECme3yoOiLzvtsRFlXQ1nXJII1WZdaCKxaRPBMj-WmW8PPw8uCpSzcUR0Hsncv--oYW1GXNHBASLCvj0LMVxCqNGEiaCfuPryJq3NrGtlqp_xhdFYpaO9FzkTPp-nRlceeTzvVZB446waWgjGaILfDFPB8ZVubjXCU0ss3zvPAic7' },
  { id: 5, name: 'Chloe Thompson', role: 'Customer Success', email: 'chloe.t@company.com', status: 'Away', joined: 'Nov 02, 2022', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfs5MqieldZhlEgFjQp3kXSW_shNf-oHIzJdOFu04zq4PCYYYSNcn7L0RtvZs1awwMxHnaaqYptb3xLXL3dx5aGntiVRphpbnk3crbdnkjHQQj1lQZiBrUApLdSCoNB1bVK72hbC6OCCX4rlmVBafazIyHliE77fr3O03eDXLifQhpIXM1QS6HfIABkEVjllXs_5eb1NECUYrkSstI1Nef2WewQ2t85Wzmn3O7vevI3MX_haw0A406R4N8dYuy2Klr1m9gr88LPYuJ' },
];

export default function EmployeeManagement() {
  const [search, setSearch] = useState('');
  const [employees] = useState(initialEmployees);
  const [selectedRow, setSelectedRow] = useState(null);

  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.role.toLowerCase().includes(search.toLowerCase()) ||
    e.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="text-on-surface flex min-h-screen">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col min-w-0">
        {/* Top App Bar */}
        <header className="bg-surface sticky top-0 flex justify-between items-center px-gutter w-full h-16 shadow-sm z-30">
          <div className="flex items-center gap-md">
            <h2 className="font-title-lg text-title-lg font-bold text-primary">Employee Portal</h2>
          </div>
          <div className="flex items-center gap-md">
            <div className="relative hidden sm:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
              <input
                className="pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant rounded-xl text-body-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
                placeholder="Search employees..."
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-full transition-colors cursor-pointer active:scale-95">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-outline-variant cursor-pointer active:scale-95 transition-transform">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2obFR6NxPA-v8_mDXbV1RyOkkEzVVLYPTWlu_sZW5_P8xZkLO8OXG98-7-OkVCYQYYMfX05ku9hIz7PDMDGrWd0nBr6aK9mSCaiSWaAoaNIQgqs5A7y2X9y4oImihdXXG7HcVRMlHyR_-Voq-iKshETElhwdGqF_5LB91KXC3UuvaE4cOwS4YtSR_qfVHmi3QIgN6O-nAR2GxC6NCZygI_-xr78AWNHYKZ9H6knqsLdZZAHUFcMGlts4hfSJBM--_PYNEdzRQnM6W"
                alt="Admin avatar"
              />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-gutter lg:p-xl space-y-lg custom-scrollbar">
          {/* Header Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
            <div>
              <h3 className="font-headline-lg text-headline-lg text-on-surface">Employee Directory</h3>
              <p className="text-on-surface-variant font-body-md text-body-md">Manage and monitor workforce details across all departments.</p>
            </div>
            <button className="bg-primary text-on-primary px-lg py-md rounded-xl font-label-md text-label-md flex items-center gap-sm shadow-md hover:bg-primary-container transition-all active:scale-95">
              <span className="material-symbols-outlined">person_add</span>
              Add New Employee
            </button>
          </div>

          {/* Bento Grid Statistics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] border border-outline-variant/30 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-on-surface-variant font-label-md text-label-md">Total Employees</span>
                <span className="material-symbols-outlined text-primary bg-primary-fixed/20 p-2 rounded-lg">groups</span>
              </div>
              <div className="mt-4">
                <p className="text-headline-md font-headline-md text-on-surface">1,248</p>
                <p className="text-secondary font-label-sm text-label-sm">+12% from last month</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] border border-outline-variant/30 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-on-surface-variant font-label-md text-label-md">Active Status</span>
                <span className="material-symbols-outlined text-green-600 bg-green-100 p-2 rounded-lg">check_circle</span>
              </div>
              <div className="mt-4">
                <p className="text-headline-md font-headline-md text-on-surface">1,102</p>
                <p className="text-on-surface-variant font-label-sm text-label-sm">88% of workforce</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] border border-outline-variant/30 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-on-surface-variant font-label-md text-label-md">Departments</span>
                <span className="material-symbols-outlined text-tertiary bg-tertiary-fixed/20 p-2 rounded-lg">account_tree</span>
              </div>
              <div className="mt-4">
                <p className="text-headline-md font-headline-md text-on-surface">14</p>
                <p className="text-on-surface-variant font-label-sm text-label-sm">Across 3 locations</p>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] border border-outline-variant/30 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <span className="text-on-surface-variant font-label-md text-label-md">Pending Requests</span>
                <span className="material-symbols-outlined text-error bg-error-container p-2 rounded-lg">pending_actions</span>
              </div>
              <div className="mt-4">
                <p className="text-headline-md font-headline-md text-on-surface">43</p>
                <p className="text-error font-label-sm text-label-sm">Requires immediate action</p>
              </div>
            </div>
          </div>

          {/* Main Data Table */}
          <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] border border-outline-variant/30 overflow-hidden">
            <div className="px-lg py-md border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low/50">
              <h4 className="font-title-lg text-title-lg text-on-surface">Workforce List</h4>
              <div className="flex gap-sm">
                <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg border border-outline-variant/50 transition-colors">
                  <span className="material-symbols-outlined">filter_list</span>
                </button>
                <button className="p-2 text-on-surface-variant hover:bg-surface-container-high rounded-lg border border-outline-variant/50 transition-colors">
                  <span className="material-symbols-outlined">download</span>
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low/30">
                    <th className="px-lg py-md font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Employee Name</th>
                    <th className="px-lg py-md font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Department</th>
                    <th className="px-lg py-md font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Status</th>
                    <th className="px-lg py-md font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider">Joined Date</th>
                    <th className="px-lg py-md font-label-sm text-label-sm text-on-surface-variant uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {filtered.map((emp) => (
                    <tr
                      key={emp.id}
                      className={`hover:bg-surface transition-colors cursor-pointer ${selectedRow === emp.id ? 'bg-surface-container-low' : ''}`}
                      onClick={() => setSelectedRow(emp.id)}
                    >
                      <td className="px-lg py-md">
                        <div className="flex items-center gap-md">
                          <img className="w-10 h-10 rounded-full object-cover" src={emp.avatar} alt={emp.name} />
                          <div>
                            <p className="font-label-md text-label-md text-on-surface">{emp.name}</p>
                            <p className="text-xs text-on-surface-variant">{emp.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-lg py-md">
                        <span className="text-body-md font-body-md text-on-surface">{emp.role}</span>
                      </td>
                      <td className="px-lg py-md">
                        {emp.status === 'Active' ? (
                          <div className="inline-flex items-center gap-sm px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold uppercase tracking-tight">
                            <span className="w-2 h-2 rounded-full bg-green-600"></span>
                            Active
                          </div>
                        ) : (
                          <div className="inline-flex items-center gap-sm px-3 py-1 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant text-xs font-bold uppercase tracking-tight">
                            <span className="w-2 h-2 rounded-full bg-secondary"></span>
                            Away
                          </div>
                        )}
                      </td>
                      <td className="px-lg py-md text-on-surface-variant text-body-sm">{emp.joined}</td>
                      <td className="px-lg py-md text-right">
                        <div className="flex justify-end gap-xs">
                          <button className="px-3 py-1.5 text-primary hover:bg-primary-fixed/20 rounded-lg text-label-sm font-label-sm transition-colors">Edit</button>
                          <button className="px-3 py-1.5 text-on-surface-variant hover:bg-surface-container-high rounded-lg text-label-sm font-label-sm transition-colors">View Profile</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-lg py-xl text-center">
                        <span className="material-symbols-outlined text-[48px] text-outline-variant mb-sm block mx-auto">person_off</span>
                        <p className="font-body-md text-body-md text-on-surface-variant">No employees found</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-lg py-md border-t border-outline-variant/30 flex justify-between items-center bg-surface-container-low/20">
              <p className="text-label-sm font-label-sm text-on-surface-variant">Showing {filtered.length} of 1,248 employees</p>
              <div className="flex items-center gap-sm">
                <button className="p-2 border border-outline-variant/50 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors disabled:opacity-30" disabled>
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <span className="text-label-sm font-bold text-primary px-3 py-1 bg-primary-fixed/20 rounded-lg">1</span>
                <button className="p-2 border border-outline-variant/50 rounded-lg text-on-surface-variant hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 pb-safe px-2 bg-surface shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] rounded-t-xl">
        <a className="flex flex-col items-center justify-center text-on-surface-variant active:scale-90 transition-transform" href="/dashboard">
          <span className="material-symbols-outlined">home</span>
          <span className="font-label-sm text-label-sm">Home</span>
        </a>
        <a className="flex flex-col items-center justify-center bg-secondary-container text-on-secondary-container rounded-xl px-4 py-1 active:scale-90 transition-transform" href="/admin/employees">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
          <span className="font-label-sm text-label-sm">Directory</span>
        </a>
        <a className="flex flex-col items-center justify-center text-on-surface-variant active:scale-90 transition-transform" href="/request-history">
          <span className="material-symbols-outlined">pending_actions</span>
          <span className="font-label-sm text-label-sm">Requests</span>
        </a>
        <a className="flex flex-col items-center justify-center text-on-surface-variant active:scale-90 transition-transform" href="#">
          <span className="material-symbols-outlined">person</span>
          <span className="font-label-sm text-label-sm">Profile</span>
        </a>
      </nav>
    </div>
  );
}

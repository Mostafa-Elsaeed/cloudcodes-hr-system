import { useState } from 'react';

const initialEmployees = [
  { id: 1, name: 'Alex Morgan', role: 'Senior Developer', department: 'Engineering', email: 'alex@company.com', status: 'Active', avatar: 'AM' },
  { id: 2, name: 'Sarah Miller', role: 'HR Manager', department: 'Human Resources', email: 'sarah@company.com', status: 'Active', avatar: 'SM' },
  { id: 3, name: 'James Wilson', role: 'Frontend Developer', department: 'Engineering', email: 'james@company.com', status: 'Active', avatar: 'JW' },
  { id: 4, name: 'Emily Chen', role: 'Backend Developer', department: 'Engineering', email: 'emily@company.com', status: 'On Leave', avatar: 'EC' },
  { id: 5, name: 'David Brown', role: 'QA Engineer', department: 'Engineering', email: 'david@company.com', status: 'Active', avatar: 'DB' },
  { id: 6, name: 'Lisa Taylor', role: 'Product Manager', department: 'Product', email: 'lisa@company.com', status: 'Active', avatar: 'LT' },
];

export default function EmployeeManagement() {
  const [search, setSearch] = useState('');
  const [employees] = useState(initialEmployees);

  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(search.toLowerCase()) ||
    e.role.toLowerCase().includes(search.toLowerCase()) ||
    e.department.toLowerCase().includes(search.toLowerCase())
  );

  const statusColor = (s) => {
    if (s === 'Active') return 'bg-green-100 text-green-800';
    if (s === 'On Leave') return 'bg-yellow-100 text-yellow-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div className="min-h-screen bg-surface pt-2 pb-24">
      {/* Header */}
      <header className="bg-surface-container-lowest border-b border-outline-variant px-gutter py-3 sticky top-0 z-40">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-headline-lg text-headline-lg text-on-surface font-bold">Employee Management</h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Manage and view all employees</p>
          </div>
          <button className="px-md py-2 bg-primary text-on-primary rounded-xl font-label-md text-label-md font-medium active:scale-95 transition-transform shadow-sm">
            <span className="material-symbols-outlined text-[18px] align-middle mr-1">add</span>
            Add
          </button>
        </div>
      </header>

      <div className="px-gutter pt-lg">
        {/* Search */}
        <div className="relative mb-lg">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-[20px]">search</span>
          <input
            type="text"
            placeholder="Search employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-10 py-3 bg-surface-container-lowest text-body-md font-body-md border border-outline rounded-xl focus:outline-none focus:border-2 focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          )}
        </div>

        {/* Department Stats */}
        <div className="grid grid-cols-3 gap-sm mb-lg">
          <div className="bg-surface-container-lowest rounded-xl p-sm text-center border border-outline-variant/50 shadow-sm">
            <span className="font-headline-md text-headline-md font-bold">{employees.length}</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant block">Total</span>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-sm text-center border border-outline-variant/50 shadow-sm">
            <span className="font-headline-md text-headline-md font-bold">{employees.filter(e => e.status === 'Active').length}</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant block">Active</span>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-sm text-center border border-outline-variant/50 shadow-sm">
            <span className="font-headline-md text-headline-md font-bold">{employees.filter(e => e.status === 'On Leave').length}</span>
            <span className="font-label-sm text-label-sm text-on-surface-variant block">On Leave</span>
          </div>
        </div>

        {/* Employee List */}
        <h2 className="font-headline-md text-headline-md font-bold mb-sm">All Employees</h2>
        <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-sm">
          {filtered.map((emp, i) => (
            <div key={emp.id} className={`p-md flex items-center gap-md ${i !== 0 ? 'border-t border-outline-variant/50' : ''}`}>
              <div className="w-10 h-10 bg-primary-container rounded-full flex items-center justify-center shrink-0">
                <span className="font-label-md text-label-md text-on-primary-container font-bold">{emp.avatar}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-title-lg text-title-lg font-bold truncate">{emp.name}</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant truncate">{emp.role} · {emp.department}</p>
              </div>
              <span className={`${statusColor(emp.status)} px-sm py-0.5 rounded-full font-label-sm text-label-sm font-bold shrink-0`}>
                {emp.status}
              </span>
            </div>
          ))}
          {filtered.length === 0 && (
            <div className="p-lg text-center">
              <span className="material-symbols-outlined text-[48px] text-outline-variant mb-sm">person_off</span>
              <p className="font-body-md text-body-md text-on-surface-variant">No employees found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('hrUser', JSON.stringify({ name: 'Alex Morgan', initials: 'AM', role: 'Employee' }));
    window.location.href = '/dashboard';
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Header illustration area */}
      <div className="w-full h-48 bg-primary-container rounded-b-3xl flex items-center justify-center mb-lg">
        <div className="flex flex-col items-center gap-sm">
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center">
            <span className="material-symbols-outlined text-[48px] text-on-primary">badge</span>
          </div>
          <h1 className="font-headline-lg text-headline-lg text-on-primary-container font-bold">HR Portal</h1>
        </div>
      </div>

      <div className="px-gutter flex-1">
        <p className="font-body-md text-body-md text-on-surface-variant text-center mb-lg">
          Sign in to access your HR portal features
        </p>

        <form className="space-y-md" onSubmit={handleLogin}>
          <div>
            <label className="font-label-md text-label-md text-on-surface block mb-xs">Email Address</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-[20px]">mail</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex.morgan@company.com"
                className="w-full pl-10 pr-4 py-3 bg-surface-container-lowest text-body-md font-body-md border border-outline rounded-xl focus:outline-none focus:border-2 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                required
              />
            </div>
          </div>

          <div>
            <label className="font-label-md text-label-md text-on-surface block mb-xs">Password</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-on-surface-variant text-[20px]">lock</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-surface-container-lowest text-body-md font-body-md border border-outline rounded-xl focus:outline-none focus:border-2 focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all"
                required
              />
            </div>
          </div>

          <div className="flex justify-between items-center">
            <label className="flex items-center gap-sm cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded border-outline accent-primary" />
              <span className="font-body-sm text-body-sm text-on-surface-variant">Remember me</span>
            </label>
            <Link to="#" className="font-label-md text-label-md text-primary">Forgot password?</Link>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-primary text-on-primary rounded-xl font-title-lg text-title-lg font-medium hover:bg-primary/90 active:scale-95 transition-all shadow-md"
          >
            Sign In
          </button>
        </form>

        <div className="relative my-lg">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-outline-variant"></div>
          </div>
          <div className="relative flex justify-center">
            <span className="bg-surface px-sm text-body-sm text-body-sm text-on-surface-variant">or</span>
          </div>
        </div>

        <p className="text-center font-body-sm text-body-sm text-on-surface-variant">
          Don't have an account?{' '}
          <Link to="#" className="font-label-md text-label-md text-primary font-bold">Contact HR</Link>
        </p>
      </div>
    </div>
  );
}

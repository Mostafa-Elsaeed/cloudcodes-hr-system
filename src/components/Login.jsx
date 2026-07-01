import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('alex.morgan@company.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      localStorage.setItem('isLoggedIn', 'true');
      localStorage.setItem('hrUser', JSON.stringify({ name: 'Alex Morgan', initials: 'AM', role: 'Employee' }));
      setTimeout(() => {
        window.location.href = '/dashboard';
      }, 800);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface flex flex-col">
      {/* Animated gradient blobs background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[60%] h-[60%] rounded-full bg-primary/5 blur-[120px]"></div>
        <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-secondary/5 blur-[100px]"></div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col justify-between px-gutter pt-3xl pb-xl max-w-lg mx-auto w-full">
        {/* Header Section */}
        <header className="mt-xl animate-fade-in">
          <div className="flex items-center gap-sm mb-lg">
            <div className="w-12 h-12 rounded-xl bg-primary-container flex items-center justify-center text-on-primary-container shadow-lg shadow-primary/20">
              <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>corporate_fare</span>
            </div>
            <div>
              <h2 className="font-title-lg text-title-lg text-primary tracking-tight font-bold">Portal.io</h2>
            </div>
          </div>
          <div className="space-y-sm">
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-on-surface">Welcome back</h1>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-[280px]">Enter your credentials to access your workplace dashboard.</p>
          </div>
        </header>

        {/* Form Section */}
        <section className="mt-2xl flex-1 flex flex-col">
          <form className="space-y-lg" onSubmit={handleLogin}>
            {/* Email Field */}
            <div className="space-y-xs">
              <label className="font-label-md text-label-md text-on-surface-variant px-1" htmlFor="email">Company Email</label>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">mail</span>
                <input
                  className="w-full h-[56px] pl-xl pr-md bg-surface-container-lowest border border-outline-variant rounded-xl font-body-md text-body-md focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-outline-variant"
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-xs">
              <div className="flex justify-between items-center px-1">
                <label className="font-label-md text-label-md text-on-surface-variant" htmlFor="password">Password</label>
                <Link to="#" className="font-label-md text-label-md text-primary hover:underline transition-all">Forgot?</Link>
              </div>
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-md top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">lock</span>
                <input
                  className="w-full h-[56px] pl-xl pr-xl bg-surface-container-lowest border border-outline-variant rounded-xl font-body-md text-body-md focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all placeholder:text-outline-variant"
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="absolute right-md top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-on-surface transition-colors"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined">{showPassword ? 'visibility_off' : 'visibility'}</span>
                </button>
              </div>
            </div>

            {/* Primary Action */}
            <div className="pt-md">
              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className={`w-full h-[56px] rounded-xl font-label-md text-label-md shadow-lg shadow-primary/20 active:scale-[0.98] transition-all flex items-center justify-center gap-sm ${
                  isSuccess
                    ? 'bg-green-500 text-white'
                    : 'bg-primary text-on-primary'
                } ${(isLoading || isSuccess) ? 'opacity-80' : ''}`}
              >
                {isLoading ? (
                  <>
                    <span className="material-symbols-outlined animate-spin">progress_activity</span>
                    Authenticating...
                  </>
                ) : isSuccess ? (
                  <>
                    <span className="material-symbols-outlined">check_circle</span>
                    Welcome Back
                  </>
                ) : (
                  <>
                    Sign In
                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                  </>
                )}
              </button>
            </div>

            {/* Divider */}
            <div className="relative flex py-md items-center">
              <div className="flex-grow border-t border-outline-variant"></div>
              <span className="flex-shrink mx-4 text-on-surface-variant font-label-sm text-label-sm">OR CONTINUE WITH</span>
              <div className="flex-grow border-t border-outline-variant"></div>
            </div>

            {/* Biometric Action */}
            <button
              type="button"
              className="w-full h-[56px] bg-surface-container border border-outline-variant text-on-surface font-label-md text-label-md rounded-xl active:scale-[0.98] transition-transform flex items-center justify-center gap-sm group"
            >
              <span className="material-symbols-outlined text-primary text-[24px] group-hover:scale-110 transition-transform">fingerprint</span>
              Biometric Login
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer className="mt-2xl text-center space-y-xl">
          <div className="relative w-full aspect-video rounded-3xl overflow-hidden shadow-sm group">
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAEi348heJpaVw3OVWAuyq7jwz-E_06sliTyw7TNwljUP0GL1mDfLlLBYATMIiLI_pAxZaXJo6FNlRIExW2xdPb2DM_chYpvWqXaRk94YqkE0uvSt0KnMmtGobBCx5854ghqr9BJDfkHyFE4mDZCwsBKxpIx4QBBG55KlndzTlZ6__W9-NbrUQcYo8R4r80w3mkxM9aVLxujKl3Ldcg-t6Evd5-0Ma3ENiqICcnSWOOYmc58c-cuWzL9cMzJCL-T_kWBlo0umwnjDcb')" }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          </div>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Don't have an account? <Link to="#" className="text-primary font-bold">Contact HR</Link>
          </p>
        </footer>
      </main>
    </div>
  );
}

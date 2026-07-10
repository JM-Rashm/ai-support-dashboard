import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/appHook';
import { loginStart, loginSuccess, loginFailure, setScreen, DEMO_ADMIN, DEMO_AGENT, clearMessages } from '../../redux/authSlice';
import type { UserRole } from '../../types';

export default function SignIn() {
  const dispatch = useAppDispatch();
  const { loading, error, successMessage } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [demoRole, setDemoRole] = useState<UserRole>('admin');

  useEffect(() => {
    // Populate form based on chosen demo role for easier user testing
    if (demoRole === 'admin') {
      setEmail(DEMO_ADMIN.email);
      setPassword('adminpassword123');
    } else {
      setEmail(DEMO_AGENT.email);
      setPassword('agentpassword123');
    }
    dispatch(clearMessages());
  }, [demoRole, dispatch]);

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !password) {
      dispatch(loginFailure('Please fill in all fields.'));
      return;
    }

    dispatch(loginStart());

    // Simulate standard secure network latency for professional feel
    setTimeout(() => {
      if (demoRole === 'admin' && email === DEMO_ADMIN.email) {
        dispatch(loginSuccess(DEMO_ADMIN));
      } else if (demoRole === 'agent' && email === DEMO_AGENT.email) {
        dispatch(loginSuccess(DEMO_AGENT));
      } else {
        // Fallback for custom entries - default to agent role
        dispatch(loginSuccess({
          id: `usr-${Date.now()}`,
          fullName: email.split('@')[0].replace(/[^a-zA-Z]/g, ' ') || 'New User',
          email: email,
          role: demoRole,
        }));
      }
    }, 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full max-w-[440px] glass-panel rounded-2xl p-6 md:p-8 flex flex-col gap-6 relative z-10"
      id="signin-container"
    >
      {/* Header */}
      <div className="flex flex-col items-center text-center gap-2">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center overflow-hidden shadow-lg border border-white/10 bg-black/20 p-1">
          <img
            alt="Freelance App Logo"
            className="w-full h-full object-cover rounded-lg"
            src="https://lh3.googleusercontent.com/aida/AP1WRLs1yKvOZvqPTDRXQ8jI3qI0nr0tpHbXLQW-dkI0So6xMvDHhmbDHqRYfafp_zERMGyNCVzEgdEPhMj7uvQdridZrtcbKg1WDmdhERJuOSym5oz5Lj3Ym0lq3AeV07z5goVDaE8VmL-QR0UTnNbgtCsIfTlCgIXqiWXIlnICX5me6pxR2WY2IVl5P8G310R-DKXYLGgvpqWF0i2CFfu5li7IqoEjgNSfUnByMDd8D44eaGd_Tac9qq39SFY"
            referrerPolicy="no-referrer"
          />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-primary tracking-tight" id="signin-title">
          Sign in
        </h1>
        <p className="text-xs md:text-sm text-slate-400">
          Please enter your credentials to access the dashboard.
        </p>
      </div>

      {/* Message Notifications */}
      {error && (
        <div className="bg-red-500/15 border border-red-500/30 text-red-300 text-xs py-2.5 px-3.5 rounded-lg" role="alert">
          {error}
        </div>
      )}
      {successMessage && (
        <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs py-2.5 px-3.5 rounded-lg" role="alert">
          {successMessage}
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        {/* Email Field */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-300" htmlFor="email">
            Email Address
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Mail className="w-5 h-5" />
            </span>
            <input
              className="w-full pl-10 pr-3 py-2.5 rounded-lg text-sm glass-input placeholder-slate-500 font-sans"
              id="email"
              name="email"
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-300" htmlFor="password">
              Password
            </label>
            <button
              type="button"
              onClick={() => dispatch(setScreen('forgot'))}
              className="text-xs text-primary hover:text-sky-300 transition-colors font-medium focus:outline-none"
            >
              Forgot password?
            </button>
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Lock className="w-5 h-5" />
            </span>
            <input
              className="w-full pl-10 pr-10 py-2.5 rounded-lg text-sm glass-input placeholder-slate-500 font-sans"
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-200 transition-colors focus:outline-none"
              aria-label="Toggle password visibility"
            >
              {showPassword ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Role Selector (Demo purpose) */}
        <div className="flex flex-col gap-2 mt-1">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-300">
            Demo Login As:
          </span>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setDemoRole('admin')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-medium border transition-all duration-200 cursor-pointer ${
                demoRole === 'admin'
                  ? 'bg-sky-400/10 border-sky-400 text-sky-300 shadow-[0_0_15px_rgba(125,211,252,0.1)]'
                  : 'bg-white/3 border-white/5 text-slate-400 hover:bg-white/5'
              }`}
            >
              Admin (Jane Doe)
            </button>
            <button
              type="button"
              onClick={() => setDemoRole('agent')}
              className={`flex-1 py-2.5 rounded-lg text-xs font-medium border transition-all duration-200 cursor-pointer ${
                demoRole === 'agent'
                  ? 'bg-sky-400/10 border-sky-400 text-sky-300 shadow-[0_0_15px_rgba(125,211,252,0.1)]'
                  : 'bg-white/3 border-white/5 text-slate-400 hover:bg-white/5'
              }`}
            >
              Agent (John Smith)
            </button>
          </div>
        </div>

        {/* Sign In Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 mt-2 bg-primary hover:bg-sky-400 text-[#090d16] font-semibold text-sm rounded-lg shadow-[0_0_15px_rgba(125,211,252,0.25)] hover:shadow-[0_0_25px_rgba(125,211,252,0.45)] transition-all duration-300 flex justify-center items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#090d16] focus:ring-primary cursor-pointer disabled:opacity-50"
          id="signin-submit"
        >
          {loading ? 'Authenticating...' : 'Sign in'}
          {!loading && <ArrowRight className="w-4 h-4" />}
        </button>
      </form>

      {/* Footer Links */}
      <div className="text-center mt-2 pt-4 border-t border-white/5">
        <p className="text-xs text-slate-400">
          Don't have an account?{' '}
          <button
            onClick={() => dispatch(setScreen('signup'))}
            className="text-xs font-semibold text-primary hover:text-sky-300 transition-colors focus:outline-none"
          >
            Sign up
          </button>
        </p>
      </div>
    </motion.div>
  );
}
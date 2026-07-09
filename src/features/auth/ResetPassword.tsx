import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, ArrowRight, ArrowLeft } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../hooks/appHook';
import { resetPasswordStart, resetPasswordSuccess, resetPasswordFailure, setScreen } from '../../redux/authSlice';

export default function ResetPassword() {
  const dispatch = useAppDispatch();
  const { loading, error, successMessage } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      dispatch(resetPasswordFailure('Email is required.'));
      return;
    }

    dispatch(resetPasswordStart());

    // Simulate sending of reset email with a realistic delay
    setTimeout(() => {
      dispatch(resetPasswordSuccess(email));
    }, 800);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full max-w-[440px] glass-panel rounded-2xl p-6 md:p-8 flex flex-col gap-6 relative z-10"
      id="reset-password-container"
    >
      {/* Header / Logo */}
      <div className="flex flex-col items-center text-center gap-2">
        <div className="w-16 h-16 rounded-xl flex items-center justify-center overflow-hidden shadow-lg border border-white/10 bg-black/20 p-1 mb-1">
          <img
            alt="Logo"
            className="w-full h-full object-cover rounded-lg"
            src="https://lh3.googleusercontent.com/aida/AP1WRLs1yKvOZvqPTDRXQ8jI3qI0nr0tpHbXLQW-dkI0So6xMvDHhmbDHqRYfafp_zERMGyNCVzEgdEPhMj7uvQdridZrtcbKg1WDmdhERJuOSym5oz5Lj3Ym0lq3AeV07z5goVDaE8VmL-QR0UTnNbgtCsIfTlCgIXqiWXIlnICX5me6pxR2WY2IVl5P8G310R-DKXYLGgvpqWF0i2CFfu5li7IqoEjgNSfUnByMDd8D44eaGd_Tac9qq39SFY"
            referrerPolicy="no-referrer"
          />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-100 tracking-tight" id="reset-password-title">
          Reset Password
        </h1>
        <p className="text-xs md:text-sm text-slate-300">
          Enter your email to receive a reset link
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
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-300" htmlFor="reset-email">
            Email
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
              <Mail className="w-5 h-5" />
            </span>
            <input
              className="w-full pl-10 pr-3 py-2.5 rounded-lg text-sm glass-input placeholder-slate-500 font-sans"
              id="reset-email"
              name="email"
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 mt-2 bg-primary hover:bg-sky-400 text-[#090d16] font-semibold text-sm rounded-lg shadow-[0_0_15px_rgba(125,211,252,0.25)] hover:shadow-[0_0_25px_rgba(125,211,252,0.45)] transition-all duration-200 flex items-center justify-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#090d16] focus:ring-primary cursor-pointer disabled:opacity-50"
          id="reset-submit"
        >
          {loading ? 'Sending Link...' : 'Send Reset Link'}
          {!loading && <ArrowRight className="w-4 h-4" />}
        </button>
      </form>

      {/* Footer / Back to Login Link */}
      <div className="pt-2 flex justify-center border-t border-white/5">
        <button
          onClick={() => dispatch(setScreen('signin'))}
          className="text-xs font-semibold text-primary hover:text-sky-300 flex items-center gap-1.5 transition-colors duration-200 cursor-pointer focus:outline-none"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Login
        </button>
      </div>
    </motion.div>
  );
}
import React, { useState } from 'react';
import { X, Lock, Mail, User, Sparkles, LogIn, ArrowRight } from 'lucide-react';
import { StudentProfile } from '../types';
import { INITIAL_STUDENT_PROFILE } from '../data/universityData';

interface AuthModalProps {
  initialMode: 'login' | 'signup';
  onClose: () => void;
  onLoginSuccess: (profile: StudentProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  initialMode,
  onClose,
  onLoginSuccess,
}) => {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [email, setEmail] = useState('ahmed@student.mudl.edu');
  const [password, setPassword] = useState('••••••••••••');
  const [name, setName] = useState('Ahmed');
  const [role, setRole] = useState<'student' | 'faculty'>('student');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const profile: StudentProfile = {
      ...INITIAL_STUDENT_PROFILE,
      name: name || 'Ahmed',
      email: email || 'ahmed@student.mudl.edu',
      role,
    };
    onLoginSuccess(profile);
    onClose();
  };

  const handleDemoSignIn = (asRole: 'student' | 'faculty') => {
    const profile: StudentProfile = {
      ...INITIAL_STUDENT_PROFILE,
      name: asRole === 'student' ? 'Ahmed' : 'Prof. Alistair Vance',
      email: asRole === 'student' ? 'ahmed@student.mudl.edu' : 'a.vance@faculty.mudl.edu',
      role: asRole,
    };
    onLoginSuccess(profile);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
      <div className="relative w-full max-w-md rounded-3xl border border-amber-500/40 bg-[#070F22] p-6 sm:p-8 shadow-2xl">
        
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 rounded-full p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Brand Crest */}
        <div className="text-center mb-6">
          <div className="mx-auto mb-2 flex h-14 w-14 items-center justify-center">
            <img 
              src="/logo.png" 
              alt="University of Diverse Languages Logo" 
              referrerPolicy="no-referrer"
              className="h-14 w-14 object-contain filter drop-shadow-[0_0_15px_rgba(59,130,246,0.6)]"
            />
          </div>
          <span className="inline-block rounded-full bg-amber-500/20 px-3 py-1 text-[10px] font-bold tracking-widest text-amber-300 uppercase border border-amber-500/40">
            UDL ACADEMIC ACCESS
          </span>
          <h3 className="font-heading text-2xl font-bold text-white mt-2">
            {mode === 'login' ? 'Student & Faculty Portal' : 'Create Academic Account'}
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            {mode === 'login'
              ? 'Access your course enrollments, certificates, and live seminars.'
              : 'Join the world’s foremost diverse language university.'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="mb-6 flex rounded-xl border border-slate-800 bg-[#0A1226] p-1">
          <button
            onClick={() => setMode('login')}
            className={`flex-1 rounded-lg py-2 text-xs font-bold transition ${
              mode === 'login'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setMode('signup')}
            className={`flex-1 rounded-lg py-2 text-xs font-bold transition ${
              mode === 'signup'
                ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Register
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {mode === 'signup' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1">
                Full Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Iqra Bibi"
                  className="w-full rounded-xl border border-slate-700 bg-[#09132A] py-2 pl-9 pr-3 text-xs text-white focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              University Email / Username
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@student.mudl.edu"
                className="w-full rounded-xl border border-slate-700 bg-[#09132A] py-2 pl-9 pr-3 text-xs text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-[#09132A] py-2 pl-9 pr-3 text-xs text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <label className="flex items-center space-x-1.5 cursor-pointer">
              <input type="checkbox" defaultChecked className="rounded border-slate-700 text-amber-500" />
              <span>Remember me</span>
            </label>
            <button type="button" className="text-amber-400 hover:underline">
              Forgot password?
            </button>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 py-3 text-xs font-bold text-slate-950 shadow-md hover:brightness-110 active:scale-95 transition"
          >
            {mode === 'login' ? 'Sign In to Portal ➔' : 'Create Account ➔'}
          </button>
        </form>

        {/* Quick Demo Login Option */}
        <div className="mt-6 border-t border-slate-800 pt-4">
          <p className="text-[11px] text-slate-400 text-center mb-2 font-medium">
            Fast Preview Demo Logins:
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => handleDemoSignIn('student')}
              className="rounded-xl border border-amber-500/30 bg-amber-500/10 py-2 text-xs font-bold text-amber-300 hover:bg-amber-500/20 transition"
            >
              Sign in as Ahmed
            </button>
            <button
              onClick={() => handleDemoSignIn('faculty')}
              className="rounded-xl border border-slate-700 bg-slate-800/80 py-2 text-xs font-medium text-slate-300 hover:text-white transition"
            >
              Sign in as Faculty
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, User, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function RegisterPage() {
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (!form.name || !form.email || !form.password) {
      setError('Name, email aur password required hai.');
      return;
    }

    setLoading(true);

    try {
      const data = await register(form);

      const params = new URLSearchParams({
        email: data.email || form.email,
      });

      window.location.href = `/verify-email?${params.toString()}`;
    } catch (err) {
      setError(err.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_12%_10%,rgba(14,165,233,0.18),transparent_32%),radial-gradient(circle_at_88%_12%,rgba(20,184,166,0.18),transparent_36%)] bg-slate-50 px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-5xl items-center justify-center">
        <div className="w-full max-w-xl rounded-[2rem] bg-white p-6 shadow-2xl shadow-blue-500/10 sm:p-10">
          <a
            href="/"
            className="mb-8 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-700"
          >
            <ArrowLeft size={16} /> Back Home
          </a>

          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200">
              <img src="/icon.png" alt="NextGen Online" className="h-9 w-9 object-contain" />
            </span>

            <div>
              <strong className="block text-lg font-black text-slate-950">NEXTGEN ONLINE</strong>
              <small className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">
                Create Account
              </small>
            </div>
          </div>

          <h2 className="text-4xl font-black tracking-[-0.05em] text-slate-950">Register</h2>

          <p className="mt-2 text-sm font-semibold text-slate-500">
            Register ke baad email verification required hoga. Public account se admin access nahi milega.
          </p>

          {error && (
            <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-600">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-800">
                <User size={16} className="text-blue-600" /> Full Name
              </span>

              <input
                type="text"
                value={form.name}
                onChange={(event) => updateField('name', event.target.value)}
                placeholder="Your name"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-semibold outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-800">
                <Mail size={16} className="text-blue-600" /> Email
              </span>

              <input
                type="email"
                value={form.email}
                onChange={(event) => updateField('email', event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-semibold outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
              />
            </label>

            <label className="block">
              <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-800">
                <Lock size={16} className="text-blue-600" /> Password
              </span>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={(event) => updateField('password', event.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 pr-12 text-sm font-semibold outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-sm font-black text-white shadow-xl shadow-blue-500/20 transition hover:-translate-y-1 disabled:opacity-70"
            >
              <UserPlus size={18} />
              {loading ? 'Creating account...' : 'Create Account & Verify Email'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm font-semibold text-slate-500">
            Already have account?{' '}
            <a href="/login" className="font-black text-blue-600">
              Login
            </a>
          </p>

          <p className="mt-3 text-center text-sm font-semibold text-slate-500">
            Admin panel access?{' '}
            <a href="/admin-login" className="font-black text-slate-950">
              Admin Login
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
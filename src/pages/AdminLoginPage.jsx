import { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function AdminLoginPage() {
  const { adminLogin } = useAuth();

  const params = new URLSearchParams(window.location.search);
  const redirect = params.get('redirect') || '/admin';

  const [form, setForm] = useState({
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

    if (!form.email || !form.password) {
      setError('Admin email aur password required hai.');
      return;
    }

    setLoading(true);

    try {
      await adminLogin(form);
      window.location.href = redirect;
    } catch (err) {
      setError(err.message || 'Admin login failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_12%_10%,rgba(14,165,233,0.18),transparent_32%),radial-gradient(circle_at_88%_12%,rgba(20,184,166,0.18),transparent_36%)] bg-slate-50 px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-blue-500/10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="hidden bg-slate-950 p-10 text-white lg:block">
            <a href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white">
                <img src="/icon.png" alt="NextGen Online" className="h-9 w-9 object-contain" />
              </span>

              <span>
                <strong className="block text-lg font-black">NEXTGEN ONLINE</strong>
                <small className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
                  Admin Security
                </small>
              </span>
            </a>

            <h1 className="mt-14 text-5xl font-black leading-[0.95] tracking-[-0.06em]">
              Secure admin access for your agency management.
            </h1>

            <p className="mt-6 text-base leading-8 text-white/60">
              Only approved admin accounts can access requests, users, roles, leads and business management tools.
            </p>

            <div className="mt-8 rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-5">
              <div className="flex items-center gap-2 text-sm font-black text-cyan-200">
                <ShieldCheck size={17} /> MNC-Level Access Control
              </div>

              <p className="mt-2 text-sm leading-7 text-white/60">
                Public users can never become admin through registration. Admin role is granted only from admin panel.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-10">
            <a
              href="/"
              className="mb-8 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-700"
            >
              <ArrowLeft size={16} /> Back Home
            </a>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-blue-700">
              <ShieldCheck size={16} /> Admin Panel Login
            </div>

            <h2 className="text-4xl font-black tracking-[-0.05em] text-slate-950">
              Admin Login
            </h2>

            <p className="mt-2 text-sm font-semibold leading-7 text-slate-500">
              Sirf authorized admin account se login karke admin panel access milega.
            </p>

            {error && (
              <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-600">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-800">
                  <Mail size={16} className="text-blue-600" /> Admin Email
                </span>

                <input
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  placeholder="admin@example.com"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm font-semibold outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </label>

              <label className="block">
                <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-800">
                  <Lock size={16} className="text-blue-600" /> Admin Password
                </span>

                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={form.password}
                    onChange={(event) => updateField('password', event.target.value)}
                    placeholder="Enter admin password"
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
                <ShieldCheck size={18} />
                {loading ? 'Checking access...' : 'Access Admin Panel'}
              </button>
            </form>

            <p className="mt-6 text-center text-sm font-semibold text-slate-500">
              Normal user login?{' '}
              <a href="/login" className="font-black text-blue-600">
                User Login
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading, isLoggedIn, isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-3xl bg-white p-8 text-center shadow-xl">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
          <p className="mt-4 text-sm font-black text-slate-600">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  if (!isLoggedIn) {
    const loginPath = adminOnly ? '/admin-login' : '/login';
    window.location.href = `${loginPath}?redirect=${encodeURIComponent(window.location.pathname)}`;
    return null;
  }

  if (adminOnly && !isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md rounded-[2rem] bg-white p-8 text-center shadow-2xl">
          <ShieldAlert className="mx-auto text-red-500" size={44} />

          <h1 className="mt-4 text-2xl font-black text-slate-950">
            Admin Access Required
          </h1>

          <p className="mt-2 text-sm font-semibold leading-7 text-slate-500">
            {user?.name}, is page ko access karne ke liye admin account required hai.
          </p>

          <a
            href="/admin-login"
            className="mt-6 inline-flex rounded-full bg-slate-950 px-6 py-3 text-sm font-black text-white"
          >
            Admin Login
          </a>
        </div>
      </div>
    );
  }

  return children;
}
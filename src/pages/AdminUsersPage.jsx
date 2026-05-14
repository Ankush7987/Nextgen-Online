import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  RefreshCw,
  Search,
  ShieldCheck,
  ShieldOff,
  User,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

function getApiBase() {
  return import.meta.env.VITE_API_URL?.replace(/\/$/, '') || '';
}

function formatDate(value) {
  if (!value) return 'N/A';

  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

export default function AdminUsersPage() {
  const { token, user } = useAuth();

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState('');
  const [error, setError] = useState('');

  const apiBase = getApiBase();

  function getAuthHeaders() {
    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  async function loadUsers() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${apiBase}/api/users`, {
        headers: {
          ...getAuthHeaders(),
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not load users.');
      }

      setUsers(data.users || []);
    } catch (err) {
      setError(err.message || 'Could not load users.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return users;

    return users.filter((item) =>
      [item.name, item.email, item.role]
        .join(' ')
        .toLowerCase()
        .includes(query)
    );
  }, [users, search]);

  async function updateRole(targetUser, role) {
    const confirmText =
      role === 'admin'
        ? `Grant admin access to ${targetUser.name}?`
        : `Remove admin access from ${targetUser.name}?`;

    if (!confirm(confirmText)) return;

    setSavingId(targetUser._id);
    setError('');

    try {
      const response = await fetch(`${apiBase}/api/users/${targetUser._id}/role`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ role }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not update user role.');
      }

      setUsers((current) =>
        current.map((item) => (item._id === targetUser._id ? data.user : item))
      );
    } catch (err) {
      setError(err.message || 'Could not update user role.');
    } finally {
      setSavingId('');
    }
  }

  const totalAdmins = users.filter((item) => item.role === 'admin').length;
  const totalVerified = users.filter((item) => item.emailVerified).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <header className="border-b border-slate-200/70 bg-white/85 px-4 py-5 backdrop-blur-xl sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <a
              href="/admin"
              className="mb-4 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-black text-slate-700"
            >
              <ArrowLeft size={16} /> Back to Dashboard
            </a>

            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-blue-700">
              <Users size={14} /> User Access Management
            </div>

            <h1 className="mt-2 text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-4xl">
              Admin Access Control
            </h1>

            <p className="mt-1 text-sm font-semibold text-slate-500">
              Users ko admin access do ya remove karo. Public registration se admin access nahi milega.
            </p>
          </div>

          <button
            onClick={loadUsers}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:-translate-y-0.5"
          >
            <RefreshCw size={17} /> Refresh
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-bold text-red-600">
            {error}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.7rem] border border-white/70 bg-white/80 p-5 shadow-xl shadow-blue-500/5">
            <p className="text-sm font-extrabold text-slate-500">Total Users</p>
            <h3 className="mt-2 text-3xl font-black text-slate-950">{users.length}</h3>
          </div>

          <div className="rounded-[1.7rem] border border-white/70 bg-white/80 p-5 shadow-xl shadow-blue-500/5">
            <p className="text-sm font-extrabold text-slate-500">Admins</p>
            <h3 className="mt-2 text-3xl font-black text-slate-950">{totalAdmins}</h3>
          </div>

          <div className="rounded-[1.7rem] border border-white/70 bg-white/80 p-5 shadow-xl shadow-blue-500/5">
            <p className="text-sm font-extrabold text-slate-500">Verified Users</p>
            <h3 className="mt-2 text-3xl font-black text-slate-950">{totalVerified}</h3>
          </div>
        </div>

        <div className="mt-6 rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-xl shadow-blue-500/5">
          <label className="relative block">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              size={18}
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by name, email or role..."
              className="h-[52px] w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm font-semibold outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
            />
          </label>
        </div>

        <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-xl shadow-blue-500/5">
          {loading ? (
            <div className="flex h-72 items-center justify-center">
              <Loader2 className="animate-spin text-blue-600" size={34} />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-left text-xs font-black uppercase tracking-[0.12em] text-slate-500">
                    <th className="px-5 py-4">User</th>
                    <th className="px-5 py-4">Role</th>
                    <th className="px-5 py-4">Email Status</th>
                    <th className="px-5 py-4">Joined</th>
                    <th className="px-5 py-4 text-right">Action</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((item) => {
                    const isSelf = user?._id === item._id;
                    const isAdmin = item.role === 'admin';

                    return (
                      <tr key={item._id} className="transition hover:bg-blue-50/40">
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                              <User size={18} />
                            </div>

                            <div>
                              <p className="font-black text-slate-950">{item.name}</p>
                              <p className="text-xs font-semibold text-slate-500">
                                {item.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-black ring-1 ${
                              isAdmin
                                ? 'bg-slate-950 text-white ring-slate-950'
                                : 'bg-slate-100 text-slate-700 ring-slate-200'
                            }`}
                          >
                            {item.role}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-black ring-1 ${
                              item.emailVerified
                                ? 'bg-emerald-50 text-emerald-700 ring-emerald-100'
                                : 'bg-orange-50 text-orange-700 ring-orange-100'
                            }`}
                          >
                            <CheckCircle2 size={13} />
                            {item.emailVerified ? 'Verified' : 'Unverified'}
                          </span>
                        </td>

                        <td className="px-5 py-4 text-xs font-bold text-slate-500">
                          {formatDate(item.createdAt)}
                        </td>

                        <td className="px-5 py-4 text-right">
                          {isAdmin ? (
                            <button
                              disabled={savingId === item._id || isSelf}
                              onClick={() => updateRole(item, 'user')}
                              className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-xs font-black text-red-600 transition hover:bg-red-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <ShieldOff size={15} />
                              {isSelf ? 'Current Admin' : 'Remove Admin'}
                            </button>
                          ) : (
                            <button
                              disabled={savingId === item._id}
                              onClick={() => updateRole(item, 'admin')}
                              className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-black text-blue-700 transition hover:bg-blue-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <ShieldCheck size={15} /> Make Admin
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
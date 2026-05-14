import { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Database,
  Download,
  Eye,
  Filter,
  Home,
  LayoutDashboard,
  Loader2,
  LogOut,
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  Send,
  ShieldCheck,
  Trash2,
  User,
  Users,
  WalletCards,
  X,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext.jsx';

const STORAGE_KEY = 'nextgen_project_leads';

const statuses = [
  'New Lead',
  'Contacted',
  'In Progress',
  'Proposal Sent',
  'Completed',
  'Cancelled',
];

function getApiBase() {
  return import.meta.env.VITE_API_URL?.replace(/\/$/, '') || '';
}

function getLocalLeads() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveLocalLeads(leads) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

function formatDate(value) {
  if (!value) return 'N/A';

  return new Intl.DateTimeFormat('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

function getLeadId(lead) {
  return lead._id || lead.id || lead.leadId;
}

function getServicesText(services) {
  if (Array.isArray(services)) return services.join(', ');
  return services || 'Not selected';
}

function getWhatsAppLink(lead) {
  const phone = String(lead.phone || '').replace(/\D/g, '');
  const finalPhone = phone.startsWith('91') ? phone : `91${phone}`;

  const message = encodeURIComponent(
    `Hello ${lead.name || ''},

We received your request on NextGen Online.
Lead ID: ${lead.leadId || 'N/A'}
Service: ${getServicesText(lead.services)}

How can we help you further?`
  );

  return `https://wa.me/${finalPhone}?text=${message}`;
}

function getStatusBadgeClass(status) {
  const map = {
    'New Lead': 'bg-blue-50 text-blue-700 ring-blue-100',
    Contacted: 'bg-cyan-50 text-cyan-700 ring-cyan-100',
    'In Progress': 'bg-violet-50 text-violet-700 ring-violet-100',
    'Proposal Sent': 'bg-orange-50 text-orange-700 ring-orange-100',
    Completed: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    Cancelled: 'bg-red-50 text-red-700 ring-red-100',
  };

  return map[status] || 'bg-slate-50 text-slate-700 ring-slate-100';
}

function StatCard({ icon: Icon, title, value, note, gradient }) {
  return (
    <div className="rounded-[1.7rem] border border-white/70 bg-white/80 p-5 shadow-xl shadow-blue-500/5 backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-500/10">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-extrabold text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-black tracking-[-0.04em] text-slate-950">
            {value}
          </h3>
          <p className="mt-1 text-xs font-bold text-slate-400">{note}</p>
        </div>

        <div
          className={`flex h-[52px] w-[52px] items-center justify-center rounded-2xl text-white shadow-lg ${gradient}`}
        >
          <Icon size={25} />
        </div>
      </div>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-slate-100">
      <small className="block text-xs font-black uppercase tracking-[0.14em] text-slate-400">
        {label}
      </small>
      <strong className="mt-1 block break-words text-sm font-black text-slate-800">
        {value || 'N/A'}
      </strong>
    </div>
  );
}

export default function AdminDashboardPage() {
  const { user, token, logout } = useAuth();

  const [leads, setLeads] = useState([]);
  const [selectedLead, setSelectedLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sourceFilter, setSourceFilter] = useState('All');
  const [error, setError] = useState('');
  const [dataSource, setDataSource] = useState('local');

  const apiBase = getApiBase();

  function getAuthHeaders() {
    return token
      ? {
          Authorization: `Bearer ${token}`,
        }
      : {};
  }

  async function loadLeads() {
    setLoading(true);
    setError('');

    try {
      if (apiBase && token) {
        const response = await fetch(`${apiBase}/api/project-leads`, {
          headers: {
            ...getAuthHeaders(),
          },
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || `API error: ${response.status}`);
        }

        const fetchedLeads = data.leads || [];

        setLeads(fetchedLeads);
        setDataSource('database');
      } else {
        setLeads(getLocalLeads());
        setDataSource('local');
      }
    } catch (err) {
      console.warn(err);
      setError(
        err.message ||
          'Backend se data load nahi hua, localStorage data show ho raha hai.'
      );
      setLeads(getLocalLeads());
      setDataSource('local');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadLeads();
  }, []);

  const sources = useMemo(() => {
    const uniqueSources = new Set(leads.map((lead) => lead.source).filter(Boolean));
    return ['All', ...Array.from(uniqueSources)];
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const query = search.trim().toLowerCase();

    return leads
      .filter((lead) => {
        if (statusFilter !== 'All' && lead.status !== statusFilter) return false;
        if (sourceFilter !== 'All' && lead.source !== sourceFilter) return false;

        if (!query) return true;

        const text = [
          lead.leadId,
          lead.name,
          lead.phone,
          lead.email,
          lead.companyOrCollege,
          lead.clientType,
          getServicesText(lead.services),
          lead.budget,
          lead.timeline,
          lead.source,
          lead.status,
          lead.message,
        ]
          .join(' ')
          .toLowerCase();

        return text.includes(query);
      })
      .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }, [leads, search, statusFilter, sourceFilter]);

  const stats = useMemo(() => {
    const total = leads.length;
    const newLeads = leads.filter((lead) => lead.status === 'New Lead').length;
    const inProgress = leads.filter((lead) => lead.status === 'In Progress').length;
    const completed = leads.filter((lead) => lead.status === 'Completed').length;

    return {
      total,
      newLeads,
      inProgress,
      completed,
    };
  }, [leads]);

  async function updateLeadStatus(lead, status) {
    const id = getLeadId(lead);
    setSavingId(id);
    setError('');

    const previousLeads = leads;

    const updatedLeads = leads.map((item) =>
      getLeadId(item) === id ? { ...item, status } : item
    );

    setLeads(updatedLeads);

    if (selectedLead && getLeadId(selectedLead) === id) {
      setSelectedLead({ ...selectedLead, status });
    }

    if (dataSource === 'local' || !apiBase || !lead._id) {
      saveLocalLeads(updatedLeads);
      setSavingId('');
      return;
    }

    try {
      const response = await fetch(`${apiBase}/api/project-leads/${lead._id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed');
      }
    } catch (err) {
      setLeads(previousLeads);
      setError(err.message || 'Status database me update nahi hua. Backend check karo.');
    } finally {
      setSavingId('');
    }
  }

  async function deleteLead(lead) {
    const yes = confirm(`Delete request ${lead.leadId || lead.name}?`);
    if (!yes) return;

    setError('');

    const id = getLeadId(lead);
    const previousLeads = leads;
    const updatedLeads = leads.filter((item) => getLeadId(item) !== id);

    setLeads(updatedLeads);

    if (selectedLead && getLeadId(selectedLead) === id) {
      setSelectedLead(null);
    }

    if (dataSource === 'local' || !apiBase || !lead._id) {
      saveLocalLeads(updatedLeads);
      return;
    }

    try {
      const response = await fetch(`${apiBase}/api/project-leads/${lead._id}`, {
        method: 'DELETE',
        headers: {
          ...getAuthHeaders(),
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed');
      }
    } catch (err) {
      setLeads(previousLeads);
      setError(err.message || 'Delete database me apply nahi hua. Backend check karo.');
    }
  }

  function exportLeadsCSV() {
    const rows = filteredLeads.map((lead) => ({
      LeadID: lead.leadId || getLeadId(lead),
      Name: lead.name || '',
      Phone: lead.phone || '',
      Email: lead.email || '',
      CompanyCollege: lead.companyOrCollege || '',
      ClientType: lead.clientType || '',
      Services: getServicesText(lead.services),
      Budget: lead.budget || '',
      Timeline: lead.timeline || '',
      Status: lead.status || '',
      Source: lead.source || '',
      CreatedAt: lead.createdAt || '',
      Message: (lead.message || '').replace(/\n/g, ' '),
    }));

    const headers = Object.keys(rows[0] || {
      LeadID: '',
      Name: '',
      Phone: '',
      Email: '',
      CompanyCollege: '',
      ClientType: '',
      Services: '',
      Budget: '',
      Timeline: '',
      Status: '',
      Source: '',
      CreatedAt: '',
      Message: '',
    });

    const csv = [
      headers.join(','),
      ...rows.map((row) =>
        headers
          .map((header) => `"${String(row[header] || '').replace(/"/g, '""')}"`)
          .join(',')
      ),
    ].join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `nextgen-requests-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-950">
      <aside className="fixed left-0 top-0 z-40 hidden h-screen w-72 border-r border-white/10 bg-slate-950 text-white shadow-2xl lg:block">
        <div className="flex h-full flex-col">
          <div className="border-b border-white/10 p-6">
            <a href="/" className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-white">
                <img src="/icon.png" alt="NextGen Online" className="h-9 w-9 object-contain" />
              </span>

              <span>
                <strong className="block text-lg font-black">NEXTGEN ONLINE</strong>
                <small className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
                  Admin Panel
                </small>
              </span>
            </a>
          </div>

          <nav className="flex-1 space-y-2 p-4">
            <a
              className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 text-sm font-black text-white"
              href="/admin"
            >
              <LayoutDashboard size={18} /> Dashboard
            </a>

            <a
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-white/60 transition hover:bg-white/10 hover:text-white"
              href="/"
            >
              <Home size={18} /> Website Home
            </a>

            <a
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-white/60 transition hover:bg-white/10 hover:text-white"
              href="/start-project"
            >
              <BriefcaseBusiness size={18} /> Start Project
            </a>

            <a
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-white/60 transition hover:bg-white/10 hover:text-white"
              href="/sales-data-solutions"
            >
              <Database size={18} /> Sales Data
            </a>

            <a
              className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-white/60 transition hover:bg-white/10 hover:text-white"
              href="/seo-website-management"
            >
              <BarChart3 size={18} /> SEO Management
            </a>
          </nav>

          <div className="space-y-4 p-4">
            <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-4">
              <div className="flex items-center gap-2 text-sm font-black text-cyan-200">
                <ShieldCheck size={17} /> Admin Mode
              </div>
              <p className="mt-2 text-xs leading-5 text-white/55">
                Requests, leads, status aur client communication yahin se manage karo.
              </p>
            </div>

            <button
              onClick={logout}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-500/10 px-4 py-3 text-sm font-black text-red-200 transition hover:bg-red-500 hover:text-white"
            >
              <LogOut size={17} /> Logout
            </button>
          </div>
        </div>
      </aside>

      <main className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/85 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-xs font-black uppercase tracking-[0.2em] text-blue-700">
                <Bell size={14} /> Request Management
              </div>

              <h1 className="mt-2 text-3xl font-black tracking-[-0.04em] text-slate-950 sm:text-4xl">
                Admin Dashboard
              </h1>

              <p className="mt-1 text-sm font-semibold text-slate-500">
                All project requests, sales leads, SEO requests, testing requests and student project leads.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black uppercase tracking-wider text-slate-500">
                Source: <span className="text-slate-950">{dataSource}</span>
              </div>

              <div className="hidden rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-black text-slate-500 md:block">
                {user?.name || 'Admin'} · {user?.role || 'admin'}
              </div>

              <button
                onClick={exportLeadsCSV}
                disabled={!filteredLeads.length}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-black text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download size={17} /> Export
              </button>

              <button
                onClick={loadLeads}
                className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-black text-white transition hover:-translate-y-0.5"
              >
                <RefreshCw size={17} /> Refresh
              </button>
            </div>
          </div>
        </header>

        <section className="px-4 py-6 sm:px-6 lg:px-8">
          {error && (
            <div className="mb-5 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm font-bold text-orange-700">
              {error}
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard
              icon={Database}
              title="Total Requests"
              value={stats.total}
              note="All service requests"
              gradient="bg-gradient-to-br from-blue-600 to-cyan-500"
            />

            <StatCard
              icon={Bell}
              title="New Leads"
              value={stats.newLeads}
              note="Need follow-up"
              gradient="bg-gradient-to-br from-orange-500 to-yellow-400"
            />

            <StatCard
              icon={Clock3}
              title="In Progress"
              value={stats.inProgress}
              note="Currently active"
              gradient="bg-gradient-to-br from-violet-600 to-blue-500"
            />

            <StatCard
              icon={CheckCircle2}
              title="Completed"
              value={stats.completed}
              note="Closed requests"
              gradient="bg-gradient-to-br from-emerald-500 to-teal-400"
            />
          </div>

          <div className="mt-6 rounded-[2rem] border border-white/70 bg-white/85 p-4 shadow-xl shadow-blue-500/5 backdrop-blur-xl">
            <div className="grid gap-4 lg:grid-cols-[1fr_220px_220px]">
              <label className="relative">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by name, phone, service, source, budget..."
                  className="h-[52px] w-full rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm font-semibold outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </label>

              <label className="relative">
                <Filter
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  size={18}
                />
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                  className="h-[52px] w-full appearance-none rounded-2xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm font-black outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                >
                  <option value="All">All Status</option>
                  {statuses.map((status) => (
                    <option value={status} key={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>

              <select
                value={sourceFilter}
                onChange={(event) => setSourceFilter(event.target.value)}
                className="h-[52px] rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-black outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
              >
                {sources.map((source) => (
                  <option value={source} key={source}>
                    {source}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-xl shadow-blue-500/5">
            <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-black tracking-[-0.03em] text-slate-950">
                  Requests List
                </h2>
                <p className="mt-1 text-sm font-semibold text-slate-500">
                  Showing {filteredLeads.length} of {leads.length} requests
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-slate-400">
                <Users size={16} /> Client Requests
              </div>
            </div>

            {loading ? (
              <div className="flex h-72 items-center justify-center">
                <Loader2 className="animate-spin text-blue-600" size={34} />
              </div>
            ) : filteredLeads.length === 0 ? (
              <div className="flex h-72 flex-col items-center justify-center p-6 text-center">
                <Database className="text-slate-300" size={44} />
                <h3 className="mt-4 text-xl font-black text-slate-950">No requests found</h3>
                <p className="mt-1 text-sm font-semibold text-slate-500">
                  Filters clear karo ya pehle website form se request submit karo.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[1120px] border-collapse">
                  <thead>
                    <tr className="bg-slate-50 text-left text-xs font-black uppercase tracking-[0.12em] text-slate-500">
                      <th className="px-5 py-4">Client</th>
                      <th className="px-5 py-4">Service</th>
                      <th className="px-5 py-4">Budget</th>
                      <th className="px-5 py-4">Timeline</th>
                      <th className="px-5 py-4">Source</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Date</th>
                      <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {filteredLeads.map((lead) => {
                      const id = getLeadId(lead);
                      const currentStatus = lead.status || 'New Lead';

                      return (
                        <tr key={id} className="align-top transition hover:bg-blue-50/40">
                          <td className="px-5 py-4">
                            <div className="flex gap-3">
                              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white">
                                <User size={18} />
                              </div>

                              <div>
                                <p className="font-black text-slate-950">
                                  {lead.name || 'Unknown'}
                                </p>
                                <p className="mt-1 text-xs font-bold text-slate-500">
                                  {lead.leadId || id}
                                </p>
                                <p className="mt-1 text-xs font-semibold text-slate-400">
                                  {lead.phone || 'No phone'}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-4">
                            <p className="max-w-[260px] text-sm font-black text-slate-800">
                              {getServicesText(lead.services)}
                            </p>
                            <p className="mt-1 max-w-[260px] truncate text-xs font-semibold text-slate-400">
                              {lead.companyOrCollege || 'No company/college'}
                            </p>
                          </td>

                          <td className="px-5 py-4">
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-black text-emerald-700">
                              <WalletCards size={13} /> {lead.budget || 'N/A'}
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-black text-blue-700">
                              <CalendarDays size={13} /> {lead.timeline || 'N/A'}
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-black text-slate-600">
                              {lead.source || 'Website'}
                            </span>
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex flex-col gap-2">
                              <span
                                className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-black ring-1 ${getStatusBadgeClass(
                                  currentStatus
                                )}`}
                              >
                                {currentStatus}
                              </span>

                              <select
                                value={currentStatus}
                                disabled={savingId === id}
                                onChange={(event) => updateLeadStatus(lead, event.target.value)}
                                className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-black text-slate-700 outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-100 disabled:opacity-60"
                              >
                                {statuses.map((status) => (
                                  <option value={status} key={status}>
                                    {status}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </td>

                          <td className="px-5 py-4 text-xs font-bold text-slate-500">
                            {formatDate(lead.createdAt)}
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex justify-end gap-2">
                              <button
                                onClick={() => setSelectedLead(lead)}
                                className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition hover:bg-blue-600 hover:text-white"
                                title="View details"
                              >
                                <Eye size={17} />
                              </button>

                              {lead.phone && (
                                <a
                                  href={getWhatsAppLink(lead)}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                                  title="WhatsApp"
                                >
                                  <MessageSquare size={17} />
                                </a>
                              )}

                              <button
                                onClick={() => deleteLead(lead)}
                                className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 transition hover:bg-red-600 hover:text-white"
                                title="Delete"
                              >
                                <Trash2 size={17} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </main>

      {selectedLead && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm">
          <aside className="h-full w-full max-w-xl overflow-y-auto bg-white shadow-2xl">
            <div className="sticky top-0 z-10 border-b border-slate-100 bg-white/90 p-5 backdrop-blur-xl">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-blue-600">
                    Request Details
                  </p>
                  <h2 className="mt-1 text-2xl font-black tracking-[-0.04em] text-slate-950">
                    {selectedLead.name}
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedLead(null)}
                  className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-700 transition hover:bg-slate-950 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="space-y-5 p-5">
              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5">
                <h3 className="text-lg font-black text-slate-950">Client Info</h3>

                <div className="mt-4 grid gap-3">
                  <Info label="Lead ID" value={selectedLead.leadId || getLeadId(selectedLead)} />
                  <Info label="Name" value={selectedLead.name} />
                  <Info label="Phone" value={selectedLead.phone} />
                  <Info label="Email" value={selectedLead.email || 'N/A'} />
                  <Info label="Company / College" value={selectedLead.companyOrCollege || 'N/A'} />
                  <Info label="Client Type" value={selectedLead.clientType || 'N/A'} />
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5">
                <h3 className="text-lg font-black text-slate-950">Project Requirement</h3>

                <div className="mt-4 grid gap-3">
                  <Info label="Services" value={getServicesText(selectedLead.services)} />
                  <Info label="Budget" value={selectedLead.budget || 'N/A'} />
                  <Info label="Timeline" value={selectedLead.timeline || 'N/A'} />
                  <Info label="Status" value={selectedLead.status || 'New Lead'} />
                  <Info label="Preferred Contact" value={selectedLead.preferredContact || 'N/A'} />
                  <Info label="References" value={selectedLead.references || 'N/A'} />
                  <Info label="Source" value={selectedLead.source || 'Website'} />
                  <Info label="Created At" value={formatDate(selectedLead.createdAt)} />
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-slate-100 bg-slate-50 p-5">
                <h3 className="text-lg font-black text-slate-950">Message</h3>
                <p className="mt-3 whitespace-pre-line text-sm font-semibold leading-7 text-slate-600">
                  {selectedLead.message || 'No message available.'}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {selectedLead.phone && (
                  <a
                    href={`tel:${selectedLead.phone}`}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-black text-white"
                  >
                    <Phone size={16} /> Call
                  </a>
                )}

                {selectedLead.email && (
                  <a
                    href={`mailto:${selectedLead.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-4 py-3 text-sm font-black text-white"
                  >
                    <Mail size={16} /> Email
                  </a>
                )}

                {selectedLead.phone && (
                  <a
                    href={getWhatsAppLink(selectedLead)}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-black text-white"
                  >
                    <Send size={16} /> WhatsApp
                  </a>
                )}
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
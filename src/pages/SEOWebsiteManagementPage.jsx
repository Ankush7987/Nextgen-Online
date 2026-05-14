import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  FileSearch,
  Gauge,
  Globe2,
  Layers3,
  LineChart,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Rocket,
  Search,
  SearchCheck,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  User,
  WalletCards,
  Wrench,
} from 'lucide-react';

import { submitProjectLead } from '../utils/projectLeadStorage.js';

const seoServices = [
  {
    icon: SearchCheck,
    title: 'Technical SEO Audit',
    text: 'Website crawling, indexing issues, broken links, sitemap, robots.txt, schema, and technical errors review.',
  },
  {
    icon: FileSearch,
    title: 'On-Page SEO',
    text: 'Title tags, meta descriptions, headings, internal links, image alt text, content structure, and page optimization.',
  },
  {
    icon: TrendingUp,
    title: 'Keyword Strategy',
    text: 'Business-focused keyword research, local keywords, service keywords, blog topics, and ranking opportunity planning.',
  },
  {
    icon: Gauge,
    title: 'Speed Optimization',
    text: 'Page speed, image optimization, lazy loading suggestions, Core Web Vitals, and performance improvement guidance.',
  },
  {
    icon: Settings,
    title: 'Website Management',
    text: 'Content updates, page changes, backups, plugin/update checks, website monitoring, and regular maintenance support.',
  },
  {
    icon: BarChart3,
    title: 'Monthly SEO Reports',
    text: 'Traffic, ranking, leads, top pages, search performance, and improvement plan in a clean monthly report.',
  },
];

const managementItems = [
  'Website content updates',
  'SEO blog publishing',
  'Technical issue monitoring',
  'Speed and performance checks',
  'Broken link fixing',
  'Landing page optimization',
  'Google Search Console review',
  'Monthly growth report',
];

const businessTypes = [
  'Local Business',
  'Startup',
  'Agency',
  'E-commerce',
  'Education / Coaching',
  'Real Estate',
  'Healthcare',
  'Service Provider',
  'Personal Brand',
  'Other',
];

const seoGoals = [
  'Increase Google ranking',
  'Get more leads',
  'Improve website speed',
  'Fix SEO issues',
  'Manage website monthly',
  'Local SEO growth',
  'Blog SEO content',
  'Complete SEO + Management',
];

const packageOptions = [
  'Basic SEO Audit',
  'Monthly SEO Management',
  'Website Management',
  'SEO + Website Management',
  'Local SEO Package',
  'Custom Requirement',
];

const budgetOptions = [
  'Under ₹3,000',
  '₹3,000 - ₹7,000',
  '₹7,000 - ₹15,000',
  '₹15,000+',
  'Not sure yet',
];

const timelineOptions = [
  'Start immediately',
  'Within 2 days',
  'Within 1 week',
  'This month',
  'Flexible',
];

const initialForm = {
  name: '',
  phone: '',
  email: '',
  company: '',
  websiteUrl: '',
  businessType: '',
  goals: ['Increase Google ranking'],
  packageType: '',
  budget: '',
  timeline: '',
  message: '',
};

function buildWhatsAppText(lead) {
  return encodeURIComponent(
    `Hello NextGen Online, I need SEO & Website Management service.\n\nLead ID: ${lead.leadId}\nName: ${lead.name}\nPhone: ${lead.phone}\nCompany: ${lead.companyOrCollege}\nBudget: ${lead.budget}\nTimeline: ${lead.timeline}\nRequirement: ${lead.message}`
  );
}

export default function SEOWebsiteManagementPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [savedTo, setSavedTo] = useState(null);

  const selectedSummary = useMemo(() => {
    return {
      websiteUrl: form.websiteUrl || 'Not added',
      businessType: form.businessType || 'Not selected',
      goals: form.goals.length ? form.goals.join(', ') : 'Not selected',
      packageType: form.packageType || 'Not selected',
      budget: form.budget || 'Not selected',
      timeline: form.timeline || 'Not selected',
    };
  }, [form]);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  }

  function toggleGoal(goal) {
    setForm((current) => {
      const exists = current.goals.includes(goal);
      const nextGoals = exists
        ? current.goals.filter((item) => item !== goal)
        : [...current.goals, goal];

      return {
        ...current,
        goals: nextGoals,
      };
    });

    setErrors((current) => ({ ...current, goals: '' }));
  }

  function validate() {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Name required hai.';
    if (!form.phone.trim()) nextErrors.phone = 'Phone number required hai.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Valid email enter karo.';
    }
    if (!form.company.trim()) nextErrors.company = 'Company / business name required hai.';
    if (!form.websiteUrl.trim()) nextErrors.websiteUrl = 'Website URL required hai.';
    if (!form.businessType) nextErrors.businessType = 'Business type select karo.';
    if (!form.goals.length) nextErrors.goals = 'At least one SEO goal select karo.';
    if (!form.packageType) nextErrors.packageType = 'Package type select karo.';
    if (!form.budget) nextErrors.budget = 'Budget select karo.';
    if (!form.timeline) nextErrors.timeline = 'Timeline select karo.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const finalMessage = `
SEO & Website Management Requirement:
Website URL: ${form.websiteUrl}
Business Type: ${form.businessType}
Goals: ${form.goals.join(', ')}
Package Type: ${form.packageType}
Extra Details: ${form.message || 'No extra details'}
      `.trim();

      const { lead, savedTo: saveTarget } = await submitProjectLead({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        clientType: 'Business',
        companyOrCollege: form.company.trim(),
        services: ['SEO & Website Management'],
        budget: form.budget,
        timeline: form.timeline,
        preferredContact: 'WhatsApp',
        references: `${form.websiteUrl} | ${form.businessType} | ${form.packageType}`,
        message: finalMessage,
        source: 'SEO & Website Management Page',
      });

      setSubmittedLead(lead);
      setSavedTo(saveTarget);
      setForm(initialForm);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-950">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_12%_10%,rgba(14,165,233,0.18),transparent_32%),radial-gradient(circle_at_88%_12%,rgba(20,184,166,0.18),transparent_36%)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="pointer-events-none absolute left-[-120px] top-24 h-72 w-72 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="pointer-events-none absolute bottom-10 right-[-90px] h-80 w-80 rounded-full bg-blue-500/15 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="reveal relative z-10">
            <a
              href="/"
              className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/75 px-4 py-2 text-sm font-bold text-blue-700 shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-cyan-300 hover:text-cyan-700"
            >
              <ArrowLeft size={17} /> Back to Home
            </a>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-cyan-700 shadow-sm">
              <Search size={16} />
              SEO & Website Management
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[0.96] tracking-[-0.06em] text-slate-950 sm:text-6xl lg:text-7xl">
              Grow Your Website Traffic, Ranking & Leads Professionally.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              We manage your website, improve SEO, fix technical issues, optimize pages,
              publish content, and provide monthly growth reports so your business can
              generate better online results.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                ['Technical SEO', SearchCheck],
                ['Website Management', Settings],
                ['Speed Optimization', Gauge],
                ['Monthly Reports', BarChart3],
              ].map(([label, Icon]) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-extrabold text-slate-700 shadow-sm backdrop-blur"
                >
                  <Icon size={16} className="text-blue-600" />
                  {label}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#request-seo"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-sm font-black text-white shadow-xl shadow-blue-500/25 transition hover:-translate-y-1 hover:shadow-2xl"
              >
                Request SEO Plan <ArrowRight size={18} />
              </a>

              <a
                href="/start-project"
                className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-black text-slate-800 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:text-blue-700"
              >
                Custom Project
              </a>
            </div>
          </div>

          <div className="reveal relative z-10 rounded-[2rem] border border-white/70 bg-white/80 p-5 shadow-2xl shadow-blue-500/15 backdrop-blur-xl sm:p-7">
            <div className="rounded-[1.6rem] bg-slate-950 p-5 text-white shadow-2xl">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-300">
                    SEO Dashboard
                  </p>
                  <h3 className="mt-2 text-2xl font-black">Growth Overview</h3>
                </div>
                <LineChart className="text-cyan-300" size={34} />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ['Organic Growth', '+184%', 'text-emerald-300'],
                  ['SEO Score', '92/100', 'text-cyan-300'],
                  ['Issues Fixed', '78', 'text-blue-300'],
                ].map(([label, value, color]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                    <p className="text-xs font-bold text-white/50">{label}</p>
                    <strong className={`mt-2 block text-3xl font-black ${color}`}>{value}</strong>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-white/80">Website Performance</span>
                  <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-black text-cyan-300">
                    Optimized
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    ['SEO Health', '92%', 'bg-cyan-300'],
                    ['Speed Score', '84%', 'bg-emerald-300'],
                    ['On-page Setup', '76%', 'bg-blue-300'],
                    ['Content Quality', '68%', 'bg-orange-300'],
                  ].map(([label, width, color]) => (
                    <div key={label}>
                      <div className="mb-1 flex justify-between text-xs font-bold text-white/60">
                        <span>{label}</span>
                        <span>{width}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div className={`h-full rounded-full ${color}`} style={{ width }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {[
                  ['Keywords', 'Tracked', Target],
                  ['Pages', 'Optimized', Layers3],
                  ['Speed', 'Improved', Gauge],
                  ['Reports', 'Monthly', ClipboardList],
                ].map(([title, status, Icon]) => (
                  <div
                    key={title}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                      <Icon size={18} />
                    </span>
                    <div>
                      <p className="text-sm font-extrabold">{title}</p>
                      <small className="text-xs font-bold text-emerald-300">{status}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="reveal mx-auto max-w-3xl text-center">
            <span className="text-sm font-black uppercase tracking-[0.24em] text-blue-600">
              What We Do
            </span>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] text-slate-950 sm:text-5xl">
              SEO + Website Management Services
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Ranking improve karne ke sath-sath website ko regularly manage, update,
              monitor aur optimize bhi karte hain.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {seoServices.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="reveal group rounded-[1.7rem] border border-blue-100 bg-white p-7 shadow-xl shadow-blue-500/5 transition duration-300 hover:-translate-y-2 hover:border-cyan-200 hover:shadow-2xl hover:shadow-blue-500/10"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/25 transition group-hover:scale-110">
                  <Icon size={26} />
                </div>
                <h3 className="text-xl font-black tracking-[-0.02em] text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-950 px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal">
            <span className="text-sm font-black uppercase tracking-[0.24em] text-cyan-300">
              Management Included
            </span>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
              Your Website Stays Updated, Optimized & Growth Ready.
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/65">
              Sirf SEO nahi, hum website management bhi handle karte hain:
              content update, page changes, issue fixing, performance checks, and monthly reports.
            </p>
          </div>

          <div className="reveal grid gap-4 sm:grid-cols-2">
            {managementItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-4 font-extrabold text-white/85 backdrop-blur"
              >
                <CheckCircle2 size={18} className="text-cyan-300" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="request-seo" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          {submittedLead && (
            <div className="reveal mb-6 flex flex-col gap-5 rounded-[1.6rem] border border-emerald-200 bg-emerald-50 p-6 sm:flex-row sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                <CheckCircle2 size={30} />
              </div>

              <div className="flex-1">
                <h2 className="text-2xl font-black text-slate-950">
                  SEO request submitted successfully!
                </h2>
                <p className="mt-1 text-slate-600">
                  Lead ID: <strong>{submittedLead.leadId}</strong> · Saved in{' '}
                  {savedTo === 'database' ? 'database' : 'local storage'}.
                </p>
              </div>

              <a
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-black text-white"
                href={`https://wa.me/919876543210?text=${buildWhatsAppText(submittedLead)}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp Now <ArrowRight size={16} />
              </a>
            </div>
          )}

          <div className="grid gap-6 lg:grid-cols-[1fr_370px]">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="reveal rounded-[2rem] border border-blue-100 bg-white p-6 shadow-2xl shadow-blue-500/10 sm:p-8"
            >
              <div className="mb-8">
                <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-blue-700">
                  <Search size={16} /> SEO Requirement Form
                </span>
                <h2 className="mt-4 text-3xl font-black tracking-[-0.04em] text-slate-950">
                  Tell Us About Your Website
                </h2>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field
                  icon={User}
                  label="Full Name *"
                  error={errors.name}
                  input={
                    <input
                      type="text"
                      placeholder="Your name"
                      value={form.name}
                      onChange={(event) => updateField('name', event.target.value)}
                    />
                  }
                />

                <Field
                  icon={Phone}
                  label="Phone / WhatsApp *"
                  error={errors.phone}
                  input={
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(event) => updateField('phone', event.target.value)}
                    />
                  }
                />

                <Field
                  icon={Mail}
                  label="Email"
                  error={errors.email}
                  input={
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(event) => updateField('email', event.target.value)}
                    />
                  }
                />

                <Field
                  icon={Rocket}
                  label="Company / Business Name *"
                  error={errors.company}
                  input={
                    <input
                      type="text"
                      placeholder="Company or business name"
                      value={form.company}
                      onChange={(event) => updateField('company', event.target.value)}
                    />
                  }
                />

                <Field
                  icon={Globe2}
                  label="Website URL *"
                  error={errors.websiteUrl}
                  input={
                    <input
                      type="url"
                      placeholder="https://yourwebsite.com"
                      value={form.websiteUrl}
                      onChange={(event) => updateField('websiteUrl', event.target.value)}
                    />
                  }
                />

                <Field
                  icon={Layers3}
                  label="Business Type *"
                  error={errors.businessType}
                  input={
                    <select
                      value={form.businessType}
                      onChange={(event) => updateField('businessType', event.target.value)}
                    >
                      <option value="">Select business type</option>
                      {businessTypes.map((type) => (
                        <option value={type} key={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  }
                />
              </div>

              <div className="mt-5">
                <label className="mb-3 flex items-center gap-2 text-sm font-black text-slate-800">
                  <Target size={16} className="text-blue-600" />
                  SEO Goal Required *
                </label>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {seoGoals.map((goal) => (
                    <button
                      type="button"
                      key={goal}
                      onClick={() => toggleGoal(goal)}
                      className={`rounded-2xl border px-4 py-3 text-left text-sm font-extrabold transition ${
                        form.goals.includes(goal)
                          ? 'border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-300 hover:bg-cyan-50'
                      }`}
                    >
                      {goal}
                    </button>
                  ))}
                </div>

                {errors.goals && (
                  <small className="mt-2 block text-sm font-bold text-red-500">
                    {errors.goals}
                  </small>
                )}
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-3">
                <Field
                  icon={ShieldCheck}
                  label="Package Type *"
                  error={errors.packageType}
                  input={
                    <select
                      value={form.packageType}
                      onChange={(event) => updateField('packageType', event.target.value)}
                    >
                      <option value="">Select package</option>
                      {packageOptions.map((option) => (
                        <option value={option} key={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  }
                />

                <Field
                  icon={WalletCards}
                  label="Budget *"
                  error={errors.budget}
                  input={
                    <select
                      value={form.budget}
                      onChange={(event) => updateField('budget', event.target.value)}
                    >
                      <option value="">Select budget</option>
                      {budgetOptions.map((budget) => (
                        <option value={budget} key={budget}>
                          {budget}
                        </option>
                      ))}
                    </select>
                  }
                />

                <Field
                  icon={Sparkles}
                  label="Timeline *"
                  error={errors.timeline}
                  input={
                    <select
                      value={form.timeline}
                      onChange={(event) => updateField('timeline', event.target.value)}
                    >
                      <option value="">Select timeline</option>
                      {timelineOptions.map((timeline) => (
                        <option value={timeline} key={timeline}>
                          {timeline}
                        </option>
                      ))}
                    </select>
                  }
                />
              </div>

              <div className="mt-5">
                <label className="mb-2 flex items-center gap-2 text-sm font-black text-slate-800">
                  <MessageSquare size={16} className="text-blue-600" />
                  Extra Requirement
                </label>

                <textarea
                  rows="6"
                  placeholder="Example: meri website rank nahi ho rahi, speed slow hai, local SEO chahiye, monthly website manage karni hai, blogs upload karne hain etc."
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-sm font-black text-white shadow-xl shadow-blue-500/25 transition hover:-translate-y-1 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={19} /> : <Send size={18} />}
                {isSubmitting ? 'Submitting...' : 'Submit SEO Request'}
              </button>
            </form>

            <aside className="reveal sticky top-28 h-fit rounded-[2rem] border border-cyan-200 bg-slate-950 p-6 text-white shadow-2xl shadow-blue-500/20">
              <span className="text-xs font-black uppercase tracking-[0.22em] text-cyan-300">
                Live SEO Summary
              </span>

              <h3 className="mt-3 text-2xl font-black">SEO Brief</h3>

              <div className="mt-6 space-y-3">
                {[
                  ['Website', selectedSummary.websiteUrl],
                  ['Business Type', selectedSummary.businessType],
                  ['Goals', selectedSummary.goals],
                  ['Package', selectedSummary.packageType],
                  ['Budget', selectedSummary.budget],
                  ['Timeline', selectedSummary.timeline],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-white/[0.08] p-4">
                    <small className="block text-xs font-bold uppercase tracking-[0.16em] text-white/45">
                      {label}
                    </small>
                    <strong className="mt-1 block text-sm font-black text-white">{value}</strong>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex gap-3 rounded-2xl bg-cyan-400/10 p-4">
                <ShieldCheck size={19} className="mt-1 shrink-0 text-cyan-300" />
                <p className="text-sm font-semibold leading-7 text-white/70">
                  We provide SEO audit, optimization, website management, and monthly
                  performance reporting based on your business goals.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

function Field({ icon: Icon, label, input, error }) {
  return (
    <label className="block">
      <span className="mb-2 flex items-center gap-2 text-sm font-black text-slate-800">
        <Icon size={16} className="text-blue-600" />
        {label}
      </span>

      <div className="[&_input]:w-full [&_input]:rounded-2xl [&_input]:border [&_input]:border-slate-200 [&_input]:bg-slate-50 [&_input]:px-4 [&_input]:py-3 [&_input]:text-sm [&_input]:font-semibold [&_input]:text-slate-800 [&_input]:outline-none [&_input]:transition [&_input]:placeholder:text-slate-400 [&_input]:focus:border-blue-400 [&_input]:focus:bg-white [&_input]:focus:ring-4 [&_input]:focus:ring-blue-100 [&_select]:w-full [&_select]:rounded-2xl [&_select]:border [&_select]:border-slate-200 [&_select]:bg-slate-50 [&_select]:px-4 [&_select]:py-3 [&_select]:text-sm [&_select]:font-semibold [&_select]:text-slate-800 [&_select]:outline-none [&_select]:transition [&_select]:focus:border-blue-400 [&_select]:focus:bg-white [&_select]:focus:ring-4 [&_select]:focus:ring-blue-100">
        {input}
      </div>

      {error && <small className="mt-2 block text-sm font-bold text-red-500">{error}</small>}
    </label>
  );
}
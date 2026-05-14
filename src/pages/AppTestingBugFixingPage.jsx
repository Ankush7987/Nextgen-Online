import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Gauge,
  Globe2,
  Laptop,
  Loader2,
  Mail,
  MessageSquare,
  MonitorSmartphone,
  Phone,
  SearchCheck,
  Send,
  ShieldCheck,
  Smartphone,
  Sparkles,
  User,
  WalletCards,
  Wrench,
} from 'lucide-react';

import { submitProjectLead } from '../utils/projectLeadStorage.js';

const testingServices = [
  {
    icon: SearchCheck,
    title: 'Manual Testing',
    text: 'Complete manual testing for website, app, forms, buttons, links, flows, and user actions.',
  },
  {
    icon: ClipboardCheck,
    title: 'Functional Testing',
    text: 'Login, signup, checkout, dashboard, forms, API flow, and business logic testing.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Responsive Testing',
    text: 'Mobile, tablet, laptop, and desktop screen testing with UI break issue reporting.',
  },
  {
    icon: Bug,
    title: 'Bug Finding & Reporting',
    text: 'Detailed bug report with screenshots, severity, steps to reproduce, and expected result.',
  },
  {
    icon: Wrench,
    title: 'Bug Fixing Support',
    text: 'Frontend, backend, UI, API, responsive, and performance related bug fixing support.',
  },
  {
    icon: Gauge,
    title: 'Performance Review',
    text: 'Basic speed, loading, broken layout, console error, and user experience improvement checks.',
  },
];

const platforms = [
  'Website',
  'Web App',
  'Mobile App',
  'Admin Panel',
  'E-commerce Website',
  'SaaS Dashboard',
  'Landing Page',
];

const testingTypes = [
  'Manual Testing',
  'Functional Testing',
  'Responsive Testing',
  'UI/UX Bug Review',
  'Performance Check',
  'Console Error Fix',
  'API Flow Testing',
  'Complete QA Report',
];

const severityOptions = [
  'Normal review',
  'Minor bugs',
  'Major bugs',
  'App is breaking',
  'Urgent production issue',
];

const budgetOptions = [
  'Under ₹2,000',
  '₹2,000 - ₹5,000',
  '₹5,000 - ₹10,000',
  '₹10,000+',
  'Not sure yet',
];

const timelineOptions = [
  'Urgent: Today',
  'Within 24 Hours',
  '2 - 3 Days',
  'Within 1 Week',
  'Flexible',
];

const initialForm = {
  name: '',
  phone: '',
  email: '',
  company: '',
  appName: '',
  appUrl: '',
  platform: '',
  testingTypes: ['Manual Testing'],
  severity: '',
  budget: '',
  timeline: '',
  message: '',
};

function buildWhatsAppText(lead) {
  return encodeURIComponent(
    `Hello NextGen Online, I need App Testing & Bug Fixing service.\n\nLead ID: ${lead.leadId}\nName: ${lead.name}\nPhone: ${lead.phone}\nCompany: ${lead.companyOrCollege}\nBudget: ${lead.budget}\nTimeline: ${lead.timeline}\nRequirement: ${lead.message}`
  );
}

export default function AppTestingBugFixingPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [savedTo, setSavedTo] = useState(null);

  const selectedSummary = useMemo(() => {
    return {
      platform: form.platform || 'Not selected',
      appName: form.appName || 'Not added',
      severity: form.severity || 'Not selected',
      testingTypes: form.testingTypes.length ? form.testingTypes.join(', ') : 'Not selected',
      budget: form.budget || 'Not selected',
      timeline: form.timeline || 'Not selected',
    };
  }, [form]);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  }

  function toggleTestingType(type) {
    setForm((current) => {
      const exists = current.testingTypes.includes(type);
      const nextTypes = exists
        ? current.testingTypes.filter((item) => item !== type)
        : [...current.testingTypes, type];

      return {
        ...current,
        testingTypes: nextTypes,
      };
    });

    setErrors((current) => ({ ...current, testingTypes: '' }));
  }

  function validate() {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Name required hai.';
    if (!form.phone.trim()) nextErrors.phone = 'Phone number required hai.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Valid email enter karo.';
    }
    if (!form.company.trim()) nextErrors.company = 'Company / client name required hai.';
    if (!form.appName.trim()) nextErrors.appName = 'App / website name required hai.';
    if (!form.platform) nextErrors.platform = 'Platform select karo.';
    if (!form.testingTypes.length) nextErrors.testingTypes = 'Testing type select karo.';
    if (!form.severity) nextErrors.severity = 'Bug severity select karo.';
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
App Testing & Bug Fixing Requirement:
Platform: ${form.platform}
App / Website Name: ${form.appName}
App / Website URL: ${form.appUrl || 'Not provided'}
Testing Types: ${form.testingTypes.join(', ')}
Bug Severity: ${form.severity}
Extra Details: ${form.message || 'No extra details'}
      `.trim();

      const { lead, savedTo: saveTarget } = await submitProjectLead({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        clientType: 'Business',
        companyOrCollege: form.company.trim(),
        services: ['App Testing & Bug Fixing'],
        budget: form.budget,
        timeline: form.timeline,
        preferredContact: 'WhatsApp',
        references: `${form.platform} | ${form.appName} | ${form.appUrl}`,
        message: finalMessage,
        source: 'App Testing & Bug Fixing Page',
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
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_12%_10%,rgba(14,165,233,0.20),transparent_32%),radial-gradient(circle_at_88%_12%,rgba(20,184,166,0.18),transparent_36%)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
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
              <ShieldCheck size={16} />
              App Testing & Bug Fixing
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[0.96] tracking-[-0.06em] text-slate-950 sm:text-6xl lg:text-7xl">
              Find Bugs. Fix Issues. Launch Better Digital Products.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              We test websites, web apps, mobile apps, admin panels, and dashboards.
              Get professional QA review, bug reports, screenshots, severity details,
              and bug fixing support.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                ['Manual QA', SearchCheck],
                ['Bug Report', Bug],
                ['Responsive Test', Smartphone],
                ['Bug Fixing', Wrench],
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
                href="#request-testing"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-7 py-4 text-sm font-black text-white shadow-xl shadow-blue-500/25 transition hover:-translate-y-1 hover:shadow-2xl"
              >
                Request Testing <ArrowRight size={18} />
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
                    QA Dashboard
                  </p>
                  <h3 className="mt-2 text-2xl font-black">Testing Overview</h3>
                </div>
                <Bug className="text-cyan-300" size={34} />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  ['Bugs Found', '42', 'text-red-300'],
                  ['Fixed Issues', '31', 'text-emerald-300'],
                  ['QA Score', '92%', 'text-cyan-300'],
                ].map(([label, value, color]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-xs font-bold text-white/50">{label}</p>
                    <strong className={`mt-2 block text-3xl font-black ${color}`}>{value}</strong>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm font-extrabold text-white/80">Bug Severity</span>
                  <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-black text-cyan-300">
                    Live Report
                  </span>
                </div>

                <div className="space-y-3">
                  {[
                    ['Critical', '82%', 'bg-red-400'],
                    ['Major', '64%', 'bg-orange-300'],
                    ['Minor', '46%', 'bg-cyan-300'],
                    ['UI Fix', '76%', 'bg-emerald-300'],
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
                  ['Console Error', 'Fixed', Code2],
                  ['Mobile Layout', 'Checked', Smartphone],
                  ['Speed Review', 'Done', Gauge],
                  ['Broken Links', 'Clean', Globe2],
                ].map(([title, status, Icon]) => (
                  <div
                    key={title}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3"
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
              What We Test
            </span>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] text-slate-950 sm:text-5xl">
              Professional Testing Services
            </h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Proper QA process ke sath app ko launch-ready banane ke liye testing,
              report, and fixing support.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testingServices.map(({ icon: Icon, title, text }) => (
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
              QA Deliverables
            </span>
            <h2 className="mt-3 text-4xl font-black tracking-[-0.04em] sm:text-5xl">
              You Get Clear Bug Reports, Not Confusion.
            </h2>
            <p className="mt-5 text-lg leading-8 text-white/65">
              Testing ke baad aapko proper bug report milegi jisme issue, screenshot,
              severity, steps to reproduce, and recommended fix mention hoga.
            </p>
          </div>

          <div className="reveal grid gap-4 sm:grid-cols-2">
            {[
              'Bug report with screenshots',
              'Severity wise issue list',
              'Steps to reproduce',
              'Responsive testing notes',
              'Console/API error details',
              'Fixing suggestions',
              'Retesting after fixes',
              'Final QA summary',
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 font-extrabold text-white/85 backdrop-blur"
              >
                <CheckCircle2 size={18} className="text-cyan-300" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="request-testing" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          {submittedLead && (
            <div className="reveal mb-6 flex flex-col gap-5 rounded-[1.6rem] border border-emerald-200 bg-emerald-50 p-6 sm:flex-row sm:items-center">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500 text-white">
                <CheckCircle2 size={30} />
              </div>

              <div className="flex-1">
                <h2 className="text-2xl font-black text-slate-950">
                  Testing request submitted successfully!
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
                  <Bug size={16} /> Testing Request Form
                </span>
                <h2 className="mt-4 text-3xl font-black tracking-[-0.04em] text-slate-950">
                  Tell Us About Your App Bugs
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
                  icon={Laptop}
                  label="Company / Client Name *"
                  error={errors.company}
                  input={
                    <input
                      type="text"
                      placeholder="Company or client name"
                      value={form.company}
                      onChange={(event) => updateField('company', event.target.value)}
                    />
                  }
                />

                <Field
                  icon={Sparkles}
                  label="App / Website Name *"
                  error={errors.appName}
                  input={
                    <input
                      type="text"
                      placeholder="Example: EduFill Dashboard"
                      value={form.appName}
                      onChange={(event) => updateField('appName', event.target.value)}
                    />
                  }
                />

                <Field
                  icon={Globe2}
                  label="App / Website URL"
                  error={errors.appUrl}
                  input={
                    <input
                      type="url"
                      placeholder="https://example.com"
                      value={form.appUrl}
                      onChange={(event) => updateField('appUrl', event.target.value)}
                    />
                  }
                />

                <Field
                  icon={MonitorSmartphone}
                  label="Platform *"
                  error={errors.platform}
                  input={
                    <select
                      value={form.platform}
                      onChange={(event) => updateField('platform', event.target.value)}
                    >
                      <option value="">Select platform</option>
                      {platforms.map((platform) => (
                        <option value={platform} key={platform}>
                          {platform}
                        </option>
                      ))}
                    </select>
                  }
                />

                <Field
                  icon={AlertTriangle}
                  label="Bug Severity *"
                  error={errors.severity}
                  input={
                    <select
                      value={form.severity}
                      onChange={(event) => updateField('severity', event.target.value)}
                    >
                      <option value="">Select severity</option>
                      {severityOptions.map((severity) => (
                        <option value={severity} key={severity}>
                          {severity}
                        </option>
                      ))}
                    </select>
                  }
                />
              </div>

              <div className="mt-5">
                <label className="mb-3 flex items-center gap-2 text-sm font-black text-slate-800">
                  <ClipboardCheck size={16} className="text-blue-600" />
                  Testing Type Required *
                </label>

                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {testingTypes.map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => toggleTestingType(type)}
                      className={`rounded-2xl border px-4 py-3 text-left text-sm font-extrabold transition ${
                        form.testingTypes.includes(type)
                          ? 'border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-cyan-300 hover:bg-cyan-50'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                {errors.testingTypes && (
                  <small className="mt-2 block text-sm font-bold text-red-500">
                    {errors.testingTypes}
                  </small>
                )}
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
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
                  Bug Details / Extra Requirement
                </label>

                <textarea
                  rows="6"
                  placeholder="Example: login page error, mobile responsive issue, dashboard slow loading, payment flow bug, console error etc."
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
                {isSubmitting ? 'Submitting...' : 'Submit Testing Request'}
              </button>
            </form>

            <aside className="reveal sticky top-28 h-fit rounded-[2rem] border border-cyan-200 bg-slate-950 p-6 text-white shadow-2xl shadow-blue-500/20">
              <span className="text-xs font-black uppercase tracking-[0.22em] text-cyan-300">
                Live QA Summary
              </span>

              <h3 className="mt-3 text-2xl font-black">Testing Brief</h3>

              <div className="mt-6 space-y-3">
                {[
                  ['Platform', selectedSummary.platform],
                  ['App Name', selectedSummary.appName],
                  ['Severity', selectedSummary.severity],
                  ['Testing', selectedSummary.testingTypes],
                  ['Budget', selectedSummary.budget],
                  ['Timeline', selectedSummary.timeline],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-2xl bg-white/8 p-4">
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
                  We provide clear QA reports with screenshots, severity, issue details,
                  and fixing guidance.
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
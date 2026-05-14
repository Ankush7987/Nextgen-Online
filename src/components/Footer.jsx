import {
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { footerServices } from '../data/siteData.js';

const socialLinks = [
  {
    label: 'Facebook',
    text: 'F',
    href: 'https://facebook.com/',
  },
  {
    label: 'LinkedIn',
    text: 'in',
    href: 'https://linkedin.com/',
  },
  {
    label: 'Instagram',
    text: 'IG',
    href: 'https://instagram.com/',
  },
  {
    label: 'Twitter / X',
    text: 'X',
    href: 'https://x.com/',
  },
];

const companyLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/#services' },
  { label: 'Projects', href: '/#work' },
  { label: 'Our Process', href: '/#process' },
  { label: 'Start Project', href: '/start-project' },
];

const serviceRoutes = {
  'Website Development': '/start-project',
  'Final Year IT Projects': '/final-year-it-projects',
  'Final Year IT Projects + Documentation': '/final-year-it-projects',
  'Freelance Project Delivery': '/start-project',
  'Freelance Delivery': '/start-project',
  'Sales Data Solutions': '/sales-data-solutions',
  'App Testing & Bug Fixing': '/app-testing-bug-fixing',
  'SEO & Website Management': '/seo-website-management',
  '3D Animated Websites': '/start-project',
  '3D Animated UI Websites': '/start-project',
  'Maintenance & Support': '/start-project',
};

const mainServiceLinks = [
  'Website Development',
  'Final Year IT Projects',
  'Sales Data Solutions',
  'App Testing & Bug Fixing',
  'SEO & Website Management',
  '3D Animated UI Websites',
];

function getServiceHref(service) {
  return serviceRoutes[service] || '/start-project';
}

export default function Footer() {
  const servicesToShow = Array.from(
    new Set([...mainServiceLinks, ...(footerServices || [])])
  ).slice(0, 9);

  return (
    <footer className="relative overflow-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-12 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-2xl shadow-blue-950/30 backdrop-blur-xl sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-cyan-200">
                <ShieldCheck size={15} />
                Premium Digital Agency
              </div>

              <h2 className="max-w-3xl text-3xl font-black tracking-[-0.04em] text-white sm:text-4xl">
                Ready to build a powerful digital solution for your business?
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/60 sm:text-base">
                Websites, IT projects, SEO, app testing, sales data and premium 3D animated web experiences.
              </p>
            </div>

            <a
              href="/start-project"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-6 py-4 text-sm font-black text-white shadow-xl shadow-cyan-500/20 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/30"
            >
              Start Your Project <ArrowRight size={18} />
            </a>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.8fr_1fr_1fr]">
          <div className="max-w-md">
            <a href="/" className="inline-flex items-center gap-3">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white shadow-lg shadow-cyan-500/10">
                <img
                  src="/icon.png"
                  alt="NextGen Online Logo"
                  className="h-9 w-9 object-contain"
                />
              </span>

              <span className="leading-none">
                <strong className="block text-lg font-black tracking-wide text-white">
                  NEXTGEN ONLINE
                </strong>
                <span className="mt-1 block text-[10px] font-black uppercase tracking-[0.22em] text-cyan-200/80">
                  Digital Solutions
                </span>
              </span>
            </a>

            <p className="mt-5 text-sm leading-7 text-white/60">
              We build premium digital experiences that drive growth and create real business impact.
              From development to SEO, testing and data solutions — everything in one place.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {socialLinks.map((item) => (
                <a
                  href={item.href}
                  aria-label={item.label}
                  key={item.label}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.06] text-xs font-black text-white transition hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500"
                >
                  {item.text}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-black uppercase tracking-[0.2em] text-white">
              Company
            </h3>

            <div className="grid gap-3">
              {companyLinks.map((link) => (
                <a
                  href={link.href}
                  key={link.label}
                  className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-white/60 transition hover:translate-x-1 hover:text-cyan-300"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan-300/50 transition group-hover:bg-cyan-300" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-black uppercase tracking-[0.2em] text-white">
              Services
            </h3>

            <div className="grid gap-3">
              {servicesToShow.map((service) => (
                <a
                  href={getServiceHref(service)}
                  key={service}
                  className="group inline-flex w-fit items-center gap-2 text-sm font-semibold text-white/60 transition hover:translate-x-1 hover:text-cyan-300"
                >
                  <ArrowRight
                    size={14}
                    className="text-cyan-300/50 transition group-hover:text-cyan-300"
                  />
                  {service}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 text-sm font-black uppercase tracking-[0.2em] text-white">
              Contact Us
            </h3>

            <div className="grid gap-4">
              <a
                href="tel:+919752519051"
                className="group flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-300/30 hover:bg-white/[0.07]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                  <Phone size={18} />
                </span>

                <span>
                  <small className="block text-xs font-bold uppercase tracking-wider text-white/40">
                    Call / WhatsApp
                  </small>
                  <strong className="mt-1 block text-sm font-black text-white group-hover:text-cyan-200">
                    +91 9752519051
                  </strong>
                </span>
              </a>

              <a
                href="mailto:hello@nextgenonline.com"
                className="group flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-300/30 hover:bg-white/[0.07]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                  <Mail size={18} />
                </span>

                <span>
                  <small className="block text-xs font-bold uppercase tracking-wider text-white/40">
                    Email
                  </small>
                  <strong className="mt-1 block break-all text-sm font-black text-white group-hover:text-cyan-200">
                    hello@nextgenonline.com
                  </strong>
                </span>
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Indore%2C%20Madhya%20Pradesh"
                target="_blank"
                rel="noreferrer"
                className="group flex gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-cyan-300/30 hover:bg-white/[0.07]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-300">
                  <MapPin size={18} />
                </span>

                <span>
                  <small className="block text-xs font-bold uppercase tracking-wider text-white/40">
                    Location
                  </small>
                  <strong className="mt-1 inline-flex items-center gap-1 text-sm font-black text-white group-hover:text-cyan-200">
                    Indore, Madhya Pradesh <ExternalLink size={13} />
                  </strong>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 NextGen Online. All rights reserved.</p>

          <div className="flex flex-wrap gap-4">
            <a href="/start-project" className="transition hover:text-cyan-300">
              Get Quote
            </a>
            <a href="/#services" className="transition hover:text-cyan-300">
              Services
            </a>
            <a href="/#work" className="transition hover:text-cyan-300">
              Portfolio
            </a>
            <a href="mailto:hello@nextgenonline.com" className="inline-flex items-center gap-1 transition hover:text-cyan-300">
              <Send size={14} /> Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
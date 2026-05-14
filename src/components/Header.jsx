import { useEffect, useMemo, useState } from 'react';
import { LogIn, LogOut, Menu, Shield, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const headerLinks = [
  { label: 'Home', href: '/' },
  { label: 'IT Projects', href: '/final-year-it-projects' },
  { label: 'Sales Data', href: '/sales-data-solutions' },
  { label: 'App Testing', href: '/app-testing-bug-fixing' },
  { label: 'SEO Management', href: '/seo-website-management' },
];

function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

function getCleanPath() {
  return window.location.pathname.replace(/\/$/, '') || '/';
}

export default function Header() {
  const { user, isLoggedIn, isAdmin, logout } = useAuth();

  const [isOpen, setIsOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState(getCleanPath());

  useEffect(() => {
    function updatePath() {
      setCurrentPath(getCleanPath());
    }

    window.addEventListener('popstate', updatePath);

    return () => {
      window.removeEventListener('popstate', updatePath);
    };
  }, []);

  const activePath = useMemo(() => currentPath, [currentPath]);

  function handleLinkClick() {
    setIsOpen(false);

    setTimeout(() => {
      setCurrentPath(getCleanPath());
    }, 80);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="/"
          onClick={handleLinkClick}
          className="flex shrink-0 items-center gap-3"
          aria-label="NextGen Online"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-lg shadow-blue-500/10 ring-1 ring-slate-200">
            <img src="/icon.png" alt="NextGen Online Logo" className="h-9 w-9 object-contain" />
          </span>

          <span className="hidden leading-none sm:block">
            <strong className="block text-[16px] font-black tracking-wide text-slate-950">
              NEXTGEN ONLINE
            </strong>
            <small className="mt-1 block text-[9px] font-black uppercase tracking-[0.23em] text-slate-500">
              Digital Solutions
            </small>
          </span>
        </a>

        <nav
          className="hidden items-center gap-7 rounded-full border border-slate-200 bg-white/75 px-7 py-3 shadow-sm lg:flex"
          aria-label="Main navigation"
        >
          {headerLinks.map((link) => {
            const isActive = activePath === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className={cn(
                  'relative pb-1 text-sm font-extrabold transition-all duration-300',
                  'after:absolute after:left-0 after:-bottom-1 after:h-[3px] after:w-full after:origin-left after:rounded-full after:bg-gradient-to-r after:from-blue-600 after:to-cyan-400 after:transition-transform after:duration-300',
                  isActive
                    ? 'text-blue-700 after:scale-x-100'
                    : 'text-slate-600 after:scale-x-0 hover:text-blue-700 hover:after:scale-x-100'
                )}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          {isLoggedIn && isAdmin && (
            <a
              href="/admin"
              className="hidden items-center gap-2 rounded-full bg-slate-950 px-4 py-3 text-sm font-black text-white shadow-xl shadow-slate-950/20 sm:inline-flex"
            >
              <Shield size={16} /> Admin
            </a>
          )}

          {isLoggedIn ? (
            <button
              type="button"
              onClick={logout}
              className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-black text-slate-700 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:inline-flex"
              title={user?.email}
            >
              <LogOut size={16} /> Logout
            </button>
          ) : (
            <a
              href="/login"
              className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-black text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:inline-flex"
            >
              <LogIn size={16} /> Login
            </a>
          )}

          <a
            href="/start-project"
            onClick={handleLinkClick}
            className={cn(
              'hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-black transition-all duration-300 sm:inline-flex',
              activePath === '/start-project'
                ? 'bg-slate-950 text-white shadow-xl shadow-slate-950/20'
                : 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-xl shadow-blue-500/20 hover:-translate-y-0.5 hover:shadow-2xl hover:shadow-cyan-500/25'
            )}
          >
            Start Project <span>→</span>
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-sm transition hover:border-blue-200 hover:text-blue-700 lg:hidden"
            aria-label="Open menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white/95 px-4 py-4 shadow-xl backdrop-blur-xl lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-2" aria-label="Mobile navigation">
            {headerLinks.map((link) => {
              const isActive = activePath === link.href;

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className={cn(
                    'relative rounded-2xl px-4 py-3 text-sm font-black transition-all duration-300',
                    'after:absolute after:left-4 after:bottom-2 after:h-[3px] after:w-12 after:rounded-full after:bg-gradient-to-r after:from-blue-600 after:to-cyan-400 after:transition-transform after:duration-300',
                    isActive
                      ? 'bg-blue-50 text-blue-700 after:scale-x-100'
                      : 'bg-slate-50 text-slate-700 after:scale-x-0 hover:bg-blue-50 hover:text-blue-700 hover:after:scale-x-100'
                  )}
                >
                  {link.label}
                </a>
              );
            })}

            {isLoggedIn && isAdmin && (
              <a href="/admin" onClick={handleLinkClick} className="rounded-2xl bg-slate-950 px-4 py-3 text-center text-sm font-black text-white">
                Admin Dashboard
              </a>
            )}

            {isLoggedIn ? (
              <button
                type="button"
                onClick={logout}
                className="rounded-2xl bg-red-50 px-4 py-3 text-center text-sm font-black text-red-600"
              >
                Logout
              </button>
            ) : (
              <a
                href="/login"
                onClick={handleLinkClick}
                className="rounded-2xl bg-slate-50 px-4 py-3 text-center text-sm font-black text-slate-700"
              >
                Login
              </a>
            )}

            <a
              href="/start-project"
              onClick={handleLinkClick}
              className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-3 text-center text-sm font-black text-white shadow-lg shadow-blue-500/20"
            >
              Start Project →
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Services from './components/Services.jsx';
import Process from './components/Process.jsx';
import Projects from './components/Projects.jsx';
import Testimonials from './components/Testimonials.jsx';
import CTA from './components/CTA.jsx';
import Footer from './components/Footer.jsx';

import StartProjectPage from './pages/StartProjectPage.jsx';
import SalesDataSolutionsPage from './pages/SalesDataSolutionsPage.jsx';
import FinalYearITProjectsPage from './pages/FinalYearITProjectsPage.jsx';
import AppTestingBugFixingPage from './pages/AppTestingBugFixingPage.jsx';
import SEOWebsiteManagementPage from './pages/SEOWebsiteManagementPage.jsx';
import AdminDashboardPage from './pages/AdminDashboardPage.jsx';
import AdminUsersPage from './pages/AdminUsersPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import AdminLoginPage from './pages/AdminLoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import VerifyEmailPage from './pages/VerifyEmailPage.jsx';

gsap.registerPlugin(ScrollTrigger);

function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <Process />
      <Projects />
      <Testimonials />
      <CTA />
    </>
  );
}

function AppRoutes() {
  const app = useRef(null);
  const cleanPath = window.location.pathname.replace(/\/$/, '') || '/';

  const isLoginPage = cleanPath === '/login';
  const isAdminLoginPage = cleanPath === '/admin-login';
  const isRegisterPage = cleanPath === '/register';
  const isVerifyEmailPage = cleanPath === '/verify-email';

  const isAdminPage = cleanPath === '/admin';
  const isAdminUsersPage = cleanPath === '/admin/users';

  const isStartProjectPage = cleanPath === '/start-project';
  const isSalesDataPage = cleanPath === '/sales-data-solutions';
  const isFinalYearITPage = cleanPath === '/final-year-it-projects';
  const isTestingPage = cleanPath === '/app-testing-bug-fixing';
  const isSEOPage = cleanPath === '/seo-website-management';

  useGSAP(
    () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());

      gsap.utils.toArray('.reveal').forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 45 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: element,
              start: 'top 86%',
            },
          }
        );
      });
    },
    { scope: app, dependencies: [cleanPath] }
  );

  if (isLoginPage) return <LoginPage />;
  if (isAdminLoginPage) return <AdminLoginPage />;
  if (isRegisterPage) return <RegisterPage />;
  if (isVerifyEmailPage) return <VerifyEmailPage />;

  if (isAdminPage) {
    return (
      <ProtectedRoute adminOnly>
        <AdminDashboardPage />
      </ProtectedRoute>
    );
  }

  if (isAdminUsersPage) {
    return (
      <ProtectedRoute adminOnly>
        <AdminUsersPage />
      </ProtectedRoute>
    );
  }

  return (
    <main ref={app}>
      <Header />

      {isStartProjectPage ? (
        <StartProjectPage />
      ) : isSalesDataPage ? (
        <SalesDataSolutionsPage />
      ) : isFinalYearITPage ? (
        <FinalYearITProjectsPage />
      ) : isTestingPage ? (
        <AppTestingBugFixingPage />
      ) : isSEOPage ? (
        <SEOWebsiteManagementPage />
      ) : (
        <HomePage />
      )}

      <Footer />
    </main>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  );
}
import {
  BarChart3,
  BriefcaseBusiness,
  Bug,
  CheckCircle2,
  Code2,
  GraduationCap,
  LineChart,
  MonitorSmartphone,
  Rocket,
  SearchCheck,
  ShieldCheck,
  Sparkles,
  Workflow
} from 'lucide-react';

export const navLinks = ['Home', 'Services', 'Work', 'Process', 'Contact'];

export const stats = [
  { value: '850+', label: 'Projects Delivered', icon: Rocket },
  { value: '420+', label: 'Happy Clients', icon: CheckCircle2 },
  { value: '1,250+', label: 'Bugs Fixed', icon: Bug },
  { value: '180%', label: 'Avg. SEO Growth', icon: LineChart }
];

export const services = [
  {
    title: 'Website Development',
    description: 'Custom responsive websites built for speed, security, conversion, and scale.',
    icon: Code2
  },
  {
    title: 'Final Year IT Projects',
    description: 'Complete student projects with source code, reports, PPT, and documentation support.',
    icon: GraduationCap
  },
  {
    title: 'Freelance Project Delivery',
    description: 'Reliable white-label delivery support for freelancers, agencies, and businesses.',
    icon: BriefcaseBusiness
  },
  {
    title: 'Sales Data Solutions',
    description: 'Convert messy sales data into dashboards, insights, reports, and decisions.',
    icon: BarChart3
  },
  {
    title: 'App Testing & Bug Fixing',
    description: 'Manual testing, UI testing, responsive checks, bug reports, and performance fixes.',
    icon: ShieldCheck
  },
  {
    title: 'SEO & Website Management',
    description: 'Improve ranking, manage content, optimize pages, and grow organic traffic.',
    icon: SearchCheck
  }
];

export const processSteps = [
  {
    number: '01',
    title: 'Discover',
    text: 'We understand your business, goals, users, budget, and timeline.',
    icon: SearchCheck
  },
  {
    number: '02',
    title: 'Plan & Design',
    text: 'We prepare structure, UI direction, content plan, and development roadmap.',
    icon: Workflow
  },
  {
    number: '03',
    title: 'Build & Test',
    text: 'We develop, test, optimize, and refine every important interaction.',
    icon: MonitorSmartphone
  },
  {
    number: '04',
    title: 'Deliver & Support',
    text: 'We launch on time and support you with updates, SEO, and maintenance.',
    icon: Rocket
  }
];

export const projects = [
  {
    tag: 'Web Development',
    title: 'ShopEase E-Commerce',
    text: 'Modern e-commerce platform with advanced filtering, secure payments, and SEO structure.',
    theme: 'commerce'
  },
  {
    tag: 'Data Solutions',
    title: 'Sales Analytics Dashboard',
    text: 'Interactive sales dashboard with clean reports, charts, insights, and performance tracking.',
    theme: 'dashboard'
  },
  {
    tag: '3D Web Experience',
    title: '3D Animated UI Website',
    text: 'Immersive website experience built with Three.js, GSAP, and ScrollTrigger animations.',
    theme: 'three',
    featured: true
  },
  {
    tag: 'Student Project',
    title: 'EduHub Learning Platform',
    text: 'Learning platform with courses, quizzes, student progress, and complete documentation.',
    theme: 'learning'
  }
];

export const testimonials = [
  {
    quote: 'NextGen Online delivered our website ahead of time with excellent quality and great support throughout.',
    name: 'Michael Johnson',
    role: 'CEO, TechNova'
  },
  {
    quote: 'Their team built our final year project perfectly with proper documentation. Highly professional and reliable.',
    name: 'Priya Sharma',
    role: 'Student, Computer Science'
  },
  {
    quote: 'Excellent SEO and data solutions. Our traffic and leads have grown significantly since we started.',
    name: 'David Lee',
    role: 'Marketing Manager, GrowthMax'
  }
];

export const footerServices = [
  'Website Development',
  'Final Year IT Projects',
  'Freelance Delivery',
  'Sales Data Solutions',
  'Testing & Bug Fixing',
  'SEO & Management',
  '3D Animated Websites'
];

export const heroBadges = [
  'On-Time Delivery',
  'Quality Assured',
  '100% Satisfaction',
  'Expert Team'
];

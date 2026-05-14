import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Code2,
  Database,
  FileArchive,
  FileText,
  GraduationCap,
  Layers3,
  Laptop,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Presentation,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  User,
  WalletCards,
} from 'lucide-react';

import { submitProjectLead } from '../utils/projectLeadStorage.js';

const projectTypes = [
  {
    icon: Laptop,
    title: 'Web Application Projects',
    text: 'React, MERN, Node.js, Express, MongoDB based professional web apps.',
  },
  {
    icon: Database,
    title: 'Management System Projects',
    text: 'College, hospital, inventory, CRM, billing, library, and admin panel projects.',
  },
  {
    icon: Code2,
    title: 'Custom Source Code',
    text: 'Clean folder structure, reusable components, proper backend routes, and database models.',
  },
  {
    icon: FileText,
    title: 'Complete Documentation',
    text: 'Synopsis, SRS, project report, modules, ER diagram, DFD, screenshots, and conclusion.',
  },
  {
    icon: Presentation,
    title: 'PPT + Viva Support',
    text: 'Presentation slides, project explanation, viva questions, and demo preparation.',
  },
  {
    icon: FileArchive,
    title: 'Final Delivery Package',
    text: 'Source code, documentation PDF/DOCX, PPT, database file, setup guide, and demo support.',
  },
];

const technologies = [
  'MERN Stack',
  'React + Node.js',
  'React + Firebase',
  'HTML CSS JS',
  'PHP + MySQL',
  'Python',
  'Java',
  'Android App',
  'Not Sure',
];

const courses = [
  'BCA',
  'B.Tech / BE',
  'BSc CS / IT',
  'MCA',
  'MSc CS / IT',
  'Diploma',
  'Other',
];

const documentationItems = [
  'Synopsis',
  'SRS',
  'Project Report',
  'ER Diagram',
  'DFD',
  'Screenshots',
  'PPT',
  'Viva Q&A',
  'Setup Guide',
];

const budgetOptions = [
  'Under ₹2,000',
  '₹2,000 - ₹5,000',
  '₹5,000 - ₹10,000',
  '₹10,000+',
  'Not sure yet',
];

const timelineOptions = [
  'Urgent: 24 Hours',
  '2 - 3 Days',
  'Within 1 Week',
  'Within 15 Days',
  'Flexible',
];

const initialForm = {
  name: '',
  phone: '',
  email: '',
  course: '',
  college: '',
  technology: 'MERN Stack',
  projectTitle: '',
  budget: '',
  timeline: '',
  message: '',
};

function buildWhatsAppText(lead) {
  return encodeURIComponent(
    `Hello NextGen Online, I need Final Year IT Project with Documentation.\n\nLead ID: ${lead.leadId}\nName: ${lead.name}\nPhone: ${lead.phone}\nCollege: ${lead.companyOrCollege}\nBudget: ${lead.budget}\nTimeline: ${lead.timeline}\nRequirement: ${lead.message}`
  );
}

export default function FinalYearITProjectsPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [savedTo, setSavedTo] = useState(null);

  const selectedSummary = useMemo(() => {
    return {
      course: form.course || 'Not selected',
      technology: form.technology || 'Not selected',
      projectTitle: form.projectTitle || 'Custom project',
      budget: form.budget || 'Not selected',
      timeline: form.timeline || 'Not selected',
    };
  }, [form]);

  function updateField(name, value) {
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  }

  function validate() {
    const nextErrors = {};

    if (!form.name.trim()) nextErrors.name = 'Name required hai.';
    if (!form.phone.trim()) nextErrors.phone = 'Phone number required hai.';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Valid email enter karo.';
    }
    if (!form.course) nextErrors.course = 'Course select karo.';
    if (!form.college.trim()) nextErrors.college = 'College name required hai.';
    if (!form.technology) nextErrors.technology = 'Technology select karo.';
    if (!form.projectTitle.trim()) nextErrors.projectTitle = 'Project title / idea required hai.';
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
Final Year IT Project Requirement:
Course: ${form.course}
Technology: ${form.technology}
Project Title / Idea: ${form.projectTitle}
College: ${form.college}
Extra Details: ${form.message || 'No extra details'}
      `.trim();

      const { lead, savedTo: saveTarget } = await submitProjectLead({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        clientType: 'Student',
        companyOrCollege: form.college.trim(),
        services: ['Final Year IT Projects + Documentation'],
        budget: form.budget,
        timeline: form.timeline,
        preferredContact: 'WhatsApp',
        references: `${form.course} | ${form.technology} | ${form.projectTitle}`,
        message: finalMessage,
        source: 'Final Year IT Projects Page',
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
    <div className="itProjectPage">
      <section className="itProjectHero sectionPad">
        <div className="heroGlow one" />
        <div className="heroGlow two" />

        <div className="container itProjectHeroGrid">
          <div className="itProjectHeroCopy reveal">
            <a className="backHomeLink" href="/">
              <ArrowLeft size={17} /> Back to Home
            </a>

            <div className="eyebrow">Final Year IT Projects</div>

            <h1>Complete IT Projects With Source Code, Documentation & Viva Support.</h1>

            <p>
              Students ke liye professional final year IT projects with complete documentation,
              PPT, source code explanation, setup guide, and viva preparation support.
            </p>

            <div className="itProjectProofPills">
              <span><CheckCircle2 size={17} /> Complete Source Code</span>
              <span><FileText size={17} /> Full Documentation</span>
              <span><Presentation size={17} /> PPT + Viva Support</span>
            </div>

            <div className="heroActions">
              <a className="primaryButton" href="#request-it-project">
                Request IT Project <ArrowRight size={18} />
              </a>
              <a className="secondaryButton" href="/start-project">
                Custom Requirement
              </a>
            </div>
          </div>

          <div className="itProjectHeroPanel reveal">
            <div className="projectWindowTop">
              <span />
              <span />
              <span />
              <strong>project-dashboard.jsx</strong>
            </div>

            <div className="codePreviewBox">
              <p><span>const</span> project = &#123;</p>
              <p>&nbsp;&nbsp;title: <strong>"Final Year IT Project"</strong>,</p>
              <p>&nbsp;&nbsp;stack: <strong>"MERN Stack"</strong>,</p>
              <p>&nbsp;&nbsp;docs: <strong>"Report + PPT"</strong>,</p>
              <p>&nbsp;&nbsp;support: <strong>"Viva + Demo"</strong>,</p>
              <p>&#125;;</p>
            </div>

            <div className="itProjectMiniCards">
              <div>
                <GraduationCap size={24} />
                <strong>Student Ready</strong>
                <small>College submission focused</small>
              </div>

              <div>
                <ShieldCheck size={24} />
                <strong>Proper Docs</strong>
                <small>Report, PPT, SRS, diagrams</small>
              </div>
            </div>

            <div className="deliveryStack">
              <p><BookOpenCheck size={16} /> Project Report</p>
              <p><Code2 size={16} /> Source Code</p>
              <p><Presentation size={16} /> PPT Slides</p>
              <p><Timer size={16} /> On-time Delivery</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sectionPad">
        <div className="container">
          <div className="sectionTitle center reveal">
            <span>What We Provide</span>
            <h2>Everything Required for Final Submission</h2>
            <p>
              Project idea se lekar final demo tak, students ko ek complete professional package milta hai.
            </p>
          </div>

          <div className="itProjectCardsGrid">
            {projectTypes.map(({ icon: Icon, title, text }) => (
              <article className="itProjectCard reveal" key={title}>
                <div className="cardGlow" aria-hidden="true" />
                <div className="iconBox">
                  <Icon size={27} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="itProjectDocs sectionPad">
        <div className="container itProjectDocsGrid">
          <div className="sectionTitle reveal">
            <span>Documentation Included</span>
            <h2>Professional Project Documentation Package</h2>
            <p>
              Documentation college format ke according customize ki ja sakti hai.
              Report, diagrams, screenshots, modules, testing, conclusion sab include kar sakte hain.
            </p>
          </div>

          <div className="docsChecklist reveal">
            {documentationItems.map((item) => (
              <span key={item}>
                <CheckCircle2 size={17} /> {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="sectionPad" id="request-it-project">
        <div className="container">
          {submittedLead && (
            <div className="successBox itProjectSuccess reveal">
              <div className="successIcon">
                <CheckCircle2 size={34} />
              </div>

              <div>
                <h2>IT project request submitted successfully!</h2>
                <p>
                  Lead ID: <strong>{submittedLead.leadId}</strong> · Saved in{' '}
                  {savedTo === 'database' ? 'database' : 'local storage'}.
                </p>

                <div className="successActions">
                  <a
                    className="primaryButton compact"
                    href={`https://wa.me/919876543210?text=${buildWhatsAppText(submittedLead)}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    WhatsApp Now <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          )}

          <div className="itProjectFormGrid">
            <form className="projectFormCard itProjectFormCard reveal" onSubmit={handleSubmit} noValidate>
              <div className="formHeader">
                <span><GraduationCap size={18} /> IT Project Request Form</span>
                <strong>Student Project Requirement</strong>
              </div>

              <div className="formTwoCol">
                <label className="fieldGroup">
                  <span><User size={16} /> Full Name *</span>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(event) => updateField('name', event.target.value)}
                  />
                  {errors.name && <small>{errors.name}</small>}
                </label>

                <label className="fieldGroup">
                  <span><Phone size={16} /> Phone / WhatsApp *</span>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(event) => updateField('phone', event.target.value)}
                  />
                  {errors.phone && <small>{errors.phone}</small>}
                </label>
              </div>

              <div className="formTwoCol">
                <label className="fieldGroup">
                  <span><Mail size={16} /> Email</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(event) => updateField('email', event.target.value)}
                  />
                  {errors.email && <small>{errors.email}</small>}
                </label>

                <label className="fieldGroup">
                  <span><GraduationCap size={16} /> Course *</span>
                  <select
                    value={form.course}
                    onChange={(event) => updateField('course', event.target.value)}
                  >
                    <option value="">Select course</option>
                    {courses.map((course) => (
                      <option value={course} key={course}>{course}</option>
                    ))}
                  </select>
                  {errors.course && <small>{errors.course}</small>}
                </label>
              </div>

              <div className="formTwoCol">
                <label className="fieldGroup">
                  <span><BookOpenCheck size={16} /> College Name *</span>
                  <input
                    type="text"
                    placeholder="Your college name"
                    value={form.college}
                    onChange={(event) => updateField('college', event.target.value)}
                  />
                  {errors.college && <small>{errors.college}</small>}
                </label>

                <label className="fieldGroup">
                  <span><Code2 size={16} /> Technology *</span>
                  <select
                    value={form.technology}
                    onChange={(event) => updateField('technology', event.target.value)}
                  >
                    {technologies.map((tech) => (
                      <option value={tech} key={tech}>{tech}</option>
                    ))}
                  </select>
                  {errors.technology && <small>{errors.technology}</small>}
                </label>
              </div>

              <label className="fieldGroup">
                <span><Target size={16} /> Project Title / Idea *</span>
                <input
                  type="text"
                  placeholder="Example: College Management System, E-commerce Website, CRM Dashboard"
                  value={form.projectTitle}
                  onChange={(event) => updateField('projectTitle', event.target.value)}
                />
                {errors.projectTitle && <small>{errors.projectTitle}</small>}
              </label>

              <div className="formTwoCol">
                <label className="fieldGroup">
                  <span><WalletCards size={16} /> Budget *</span>
                  <select
                    value={form.budget}
                    onChange={(event) => updateField('budget', event.target.value)}
                  >
                    <option value="">Select budget</option>
                    {budgetOptions.map((budget) => (
                      <option value={budget} key={budget}>{budget}</option>
                    ))}
                  </select>
                  {errors.budget && <small>{errors.budget}</small>}
                </label>

                <label className="fieldGroup">
                  <span><Sparkles size={16} /> Deadline *</span>
                  <select
                    value={form.timeline}
                    onChange={(event) => updateField('timeline', event.target.value)}
                  >
                    <option value="">Select deadline</option>
                    {timelineOptions.map((timeline) => (
                      <option value={timeline} key={timeline}>{timeline}</option>
                    ))}
                  </select>
                  {errors.timeline && <small>{errors.timeline}</small>}
                </label>
              </div>

              <label className="fieldGroup">
                <span><MessageSquare size={16} /> Extra Requirement</span>
                <textarea
                  rows="6"
                  placeholder="Aapko project me kya-kya chahiye? Documentation format, PPT, viva support, technology, modules etc."
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                />
              </label>

              <button className="primaryButton submitButton" type="submit" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="spin" size={19} /> : <Send size={18} />}
                {isSubmitting ? 'Submitting...' : 'Submit IT Project Request'}
              </button>
            </form>

            <aside className="itProjectSummaryCard reveal">
              <span className="summaryLabel">Live Project Summary</span>

              <h3>Student Project Brief</h3>

              <div className="summaryList">
                <div>
                  <small>Course</small>
                  <strong>{selectedSummary.course}</strong>
                </div>

                <div>
                  <small>Technology</small>
                  <strong>{selectedSummary.technology}</strong>
                </div>

                <div>
                  <small>Project</small>
                  <strong>{selectedSummary.projectTitle}</strong>
                </div>

                <div>
                  <small>Budget</small>
                  <strong>{selectedSummary.budget}</strong>
                </div>

                <div>
                  <small>Deadline</small>
                  <strong>{selectedSummary.timeline}</strong>
                </div>
              </div>

              <div className="itProjectNote">
                <Layers3 size={18} />
                <p>
                  Final delivery me source code, documentation, PPT, setup guide,
                  aur project explanation support include kiya ja sakta hai.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
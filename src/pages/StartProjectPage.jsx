import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Copy,
  FileText,
  Globe,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  User
} from 'lucide-react';
import { submitProjectLead } from '../utils/projectLeadStorage.js';

const serviceOptions = [
  'Website Development',
  '3D Animated UI Website',
  'Final Year IT Project + Documentation',
  'SEO & Website Management',
  'App Testing & Bug Fixing',
  'Sales Data Solutions',
  'Freelance Project Delivery',
  'Maintenance & Support'
];

const budgetOptions = [
  'Under ₹10,000',
  '₹10,000 - ₹25,000',
  '₹25,000 - ₹50,000',
  '₹50,000+',
  'Not sure yet'
];

const timelineOptions = [
  'Urgent: 2-3 days',
  'Within 1 week',
  '2-4 weeks',
  '1-2 months',
  'Flexible'
];

const contactOptions = ['WhatsApp', 'Call', 'Email'];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  clientType: 'Business',
  companyOrCollege: '',
  services: [],
  budget: '',
  timeline: '',
  preferredContact: 'WhatsApp',
  references: '',
  message: ''
};

function toggleItem(list, value) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

function buildWhatsAppText(lead) {
  return encodeURIComponent(
    `Hello NextGen Online, I want to start a project.\n\nLead ID: ${lead.leadId}\nName: ${lead.name}\nPhone: ${lead.phone}\nClient Type: ${lead.clientType}\nServices: ${lead.services.join(', ')}\nBudget: ${lead.budget}\nTimeline: ${lead.timeline}\nMessage: ${lead.message}`
  );
}

export default function StartProjectPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [savedTo, setSavedTo] = useState(null);
  const [copied, setCopied] = useState(false);

  const completion = useMemo(() => {
    const checks = [
      form.name.trim(),
      form.phone.trim(),
      form.clientType,
      form.services.length > 0,
      form.budget,
      form.timeline,
      form.message.trim().length >= 20
    ];
    const done = checks.filter(Boolean).length;
    return Math.round((done / checks.length) * 100);
  }, [form]);

  const selectedServiceText = form.services.length > 0 ? form.services.join(', ') : 'No service selected yet';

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
    if (form.services.length === 0) nextErrors.services = 'At least ek service select karo.';
    if (!form.budget) nextErrors.budget = 'Budget select karo.';
    if (!form.timeline) nextErrors.timeline = 'Timeline select karo.';
    if (form.message.trim().length < 20) nextErrors.message = 'Project requirement minimum 20 characters me likho.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const { lead, savedTo: saveTarget } = await submitProjectLead({
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        companyOrCollege: form.companyOrCollege.trim(),
        references: form.references.trim(),
        message: form.message.trim()
      });
      setSubmittedLead(lead);
      setSavedTo(saveTarget);
      setForm(initialForm);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsSubmitting(false);
    }
  }

  async function copyLeadId() {
    if (!submittedLead?.leadId) return;
    await navigator.clipboard.writeText(submittedLead.leadId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="startProjectPage">
      <section className="startHero sectionPad">
        <div className="heroGlow one" />
        <div className="heroGlow two" />
        <div className="container startHeroGrid">
          <div className="startHeroCopy reveal">
            <a className="backHomeLink" href="/">
              <ArrowLeft size={17} /> Back to Home
            </a>
            <div className="eyebrow">Start Your Project</div>
            <h1>Tell us your idea. We will convert it into a premium digital product.</h1>
            <p>
              Website, 3D animated UI, student IT project, SEO, testing, dashboard or custom software —
              yaha requirement submit karo. Team review karke next step ke liye contact karegi.
            </p>
            <div className="startTrustGrid">
              <span><CheckCircle2 size={18} /> Requirement Review</span>
              <span><ShieldCheck size={18} /> Professional Delivery</span>
              <span><Sparkles size={18} /> Premium UI Quality</span>
            </div>
          </div>

          <aside className="startHeroPanel reveal">
            <div className="progressCircle" style={{ '--progress': `${completion}%` }}>
              <strong>{completion}%</strong>
              <span>Ready</span>
            </div>
            <h3>Project Brief Status</h3>
            <p>{completion < 100 ? 'Form complete karte jao. Required details add hote hi submission ready ho jayega.' : 'Perfect. Submit karke lead create kar do.'}</p>
            <div className="briefPreview">
              <small>Selected Service</small>
              <strong>{selectedServiceText}</strong>
            </div>
          </aside>
        </div>
      </section>

      <section className="container projectFormSection reveal">
        {submittedLead && (
          <div className="successBox">
            <div className="successIcon"><CheckCircle2 size={34} /></div>
            <div>
              <h2>Project request submitted successfully!</h2>
              <p>
                Lead ID: <strong>{submittedLead.leadId}</strong> · Saved in {savedTo === 'database' ? 'database' : 'local storage'}.
                Ab team requirement review karke contact karegi.
              </p>
              <div className="successActions">
                <button type="button" className="secondaryButton compact" onClick={copyLeadId}>
                  <Copy size={16} /> {copied ? 'Copied' : 'Copy Lead ID'}
                </button>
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

        <div className="projectFormGrid">
          <form className="projectFormCard" onSubmit={handleSubmit} noValidate>
            <div className="formHeader">
              <span><FileText size={18} /> Project Requirement Form</span>
              <strong>Step 1 of 1</strong>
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
                <span><Globe size={16} /> Company / College</span>
                <input
                  type="text"
                  placeholder="Company, startup, college name"
                  value={form.companyOrCollege}
                  onChange={(event) => updateField('companyOrCollege', event.target.value)}
                />
              </label>
            </div>

            <div className="fieldGroup">
              <span><User size={16} /> You are *</span>
              <div className="chipGrid four">
                {['Business', 'Student', 'Freelancer', 'Agency'].map((type) => (
                  <button
                    type="button"
                    className={form.clientType === type ? 'choiceChip active' : 'choiceChip'}
                    key={type}
                    onClick={() => updateField('clientType', type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="fieldGroup">
              <span><BriefcaseIcon /> Services Required *</span>
              <div className="chipGrid">
                {serviceOptions.map((service) => (
                  <button
                    type="button"
                    className={form.services.includes(service) ? 'choiceChip active' : 'choiceChip'}
                    key={service}
                    onClick={() => updateField('services', toggleItem(form.services, service))}
                  >
                    {service}
                  </button>
                ))}
              </div>
              {errors.services && <small>{errors.services}</small>}
            </div>

            <div className="formTwoCol">
              <label className="fieldGroup">
                <span><Sparkles size={16} /> Budget Range *</span>
                <select value={form.budget} onChange={(event) => updateField('budget', event.target.value)}>
                  <option value="">Select budget</option>
                  {budgetOptions.map((budget) => <option value={budget} key={budget}>{budget}</option>)}
                </select>
                {errors.budget && <small>{errors.budget}</small>}
              </label>

              <label className="fieldGroup">
                <span><Calendar size={16} /> Timeline *</span>
                <select value={form.timeline} onChange={(event) => updateField('timeline', event.target.value)}>
                  <option value="">Select timeline</option>
                  {timelineOptions.map((timeline) => <option value={timeline} key={timeline}>{timeline}</option>)}
                </select>
                {errors.timeline && <small>{errors.timeline}</small>}
              </label>
            </div>

            <div className="fieldGroup">
              <span><MessageSquare size={16} /> Preferred Contact</span>
              <div className="chipGrid three">
                {contactOptions.map((option) => (
                  <button
                    type="button"
                    className={form.preferredContact === option ? 'choiceChip active' : 'choiceChip'}
                    key={option}
                    onClick={() => updateField('preferredContact', option)}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <label className="fieldGroup">
              <span><Globe size={16} /> Reference Website / App Link</span>
              <input
                type="url"
                placeholder="https://example.com or any inspiration link"
                value={form.references}
                onChange={(event) => updateField('references', event.target.value)}
              />
            </label>

            <label className="fieldGroup">
              <span><MessageSquare size={16} /> Project Details *</span>
              <textarea
                rows="7"
                placeholder="Aapko kis type ka project chahiye? Features, pages, design style, deadline, login/admin panel, payment, SEO, documentation — jo bhi important ho yaha likho."
                value={form.message}
                onChange={(event) => updateField('message', event.target.value)}
              />
              {errors.message && <small>{errors.message}</small>}
            </label>

            <button className="primaryButton submitButton" type="submit" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="spin" size={19} /> : <Send size={18} />}
              {isSubmitting ? 'Submitting...' : 'Submit Project Request'}
            </button>
          </form>

          <aside className="projectSidebar">
            <div className="sidebarCard premiumSummary">
              <span className="summaryLabel">Live Summary</span>
              <h3>{form.name || 'Your Project'}</h3>
              <p>{form.message || 'Project details yaha preview honge, jisse final submission se pehle brief clear rahe.'}</p>
              <div className="summaryList">
                <div><small>Client Type</small><strong>{form.clientType}</strong></div>
                <div><small>Services</small><strong>{selectedServiceText}</strong></div>
                <div><small>Budget</small><strong>{form.budget || 'Not selected'}</strong></div>
                <div><small>Timeline</small><strong>{form.timeline || 'Not selected'}</strong></div>
              </div>
            </div>

            <div className="sidebarCard nextStepsCard">
              <h3>What happens next?</h3>
              <ul>
                <li><CheckCircle2 size={17} /> Requirement review within 24 hours</li>
                <li><CheckCircle2 size={17} /> Scope, timeline and estimated cost discussion</li>
                <li><CheckCircle2 size={17} /> UI direction + development roadmap</li>
                <li><CheckCircle2 size={17} /> Milestone based delivery and support</li>
              </ul>
            </div>

            <div className="sidebarCard contactMiniCard">
              <h3>Need quick help?</h3>
              <a href="tel:+919876543210"><Phone size={17} /> +91 98765 43210</a>
              <a href="mailto:hello@nextgenonline.com"><Mail size={17} /> hello@nextgenonline.com</a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z" stroke="currentColor" strokeWidth="2" />
      <path d="M3 12h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

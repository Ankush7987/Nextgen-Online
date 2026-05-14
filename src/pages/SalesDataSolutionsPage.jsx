import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Building2,
  CheckCircle2,
  Database,
  Filter,
  LineChart,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  User,
  Users,
  WalletCards,
} from 'lucide-react';

import { submitProjectLead } from '../utils/projectLeadStorage.js';

const dataCards = [
  {
    icon: Database,
    title: 'B2B Sales Leads Data',
    text: 'Company name, category, city, contact source, and business type wise organized sales leads.',
  },
  {
    icon: Users,
    title: 'Customer Follow-up Data',
    text: 'Call status, interested customers, hot leads, cold leads, and follow-up priority sheets.',
  },
  {
    icon: LineChart,
    title: 'Sales Analytics Reports',
    text: 'Monthly sales, revenue, conversion rate, product performance, and growth analysis reports.',
  },
  {
    icon: MapPin,
    title: 'Area-wise Market Data',
    text: 'Location based sales opportunity data for local business, stores, services, and field teams.',
  },
  {
    icon: Target,
    title: 'Target Customer Data',
    text: 'Filtered customer segments based on industry, city, requirement, budget, and business category.',
  },
  {
    icon: BarChart3,
    title: 'Dashboard Ready Data',
    text: 'Clean Excel/CSV data ready for dashboards, charts, sales tracking, and team reporting.',
  },
];

const industries = [
  'Automobile',
  'Education',
  'Real Estate',
  'Retail Shops',
  'Coaching Institutes',
  'Healthcare',
  'Local Businesses',
  'E-commerce',
  'Service Providers',
  'Startups',
];

const dataTypes = [
  'B2B Sales Leads',
  'Customer Follow-up Sheet',
  'Area-wise Business Data',
  'Sales Dashboard Data',
  'Product Sales Report',
  'Custom Data Requirement',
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
  'Within 2 days',
  'Within 1 week',
  'Flexible',
];

const initialForm = {
  name: '',
  phone: '',
  email: '',
  company: '',
  industry: '',
  location: '',
  dataType: 'B2B Sales Leads',
  budget: '',
  timeline: '',
  message: '',
};

function buildWhatsAppText(lead) {
  return encodeURIComponent(
    `Hello NextGen Online, I need Sales Data Solution.\n\nLead ID: ${lead.leadId}\nName: ${lead.name}\nPhone: ${lead.phone}\nCompany: ${lead.companyOrCollege}\nBudget: ${lead.budget}\nTimeline: ${lead.timeline}\nRequirement: ${lead.message}`
  );
}

export default function SalesDataSolutionsPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);
  const [savedTo, setSavedTo] = useState(null);

  const selectedSummary = useMemo(() => {
    return {
      industry: form.industry || 'Not selected',
      location: form.location || 'Not selected',
      dataType: form.dataType || 'Not selected',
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
    if (!form.company.trim()) nextErrors.company = 'Company / business name required hai.';
    if (!form.industry) nextErrors.industry = 'Industry select karo.';
    if (!form.location.trim()) nextErrors.location = 'Target location required hai.';
    if (!form.dataType) nextErrors.dataType = 'Data type select karo.';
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
Sales Data Requirement:
Industry: ${form.industry}
Location: ${form.location}
Data Type: ${form.dataType}
Extra Details: ${form.message || 'No extra details'}
      `.trim();

      const { lead, savedTo: saveTarget } = await submitProjectLead({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        clientType: 'Business',
        companyOrCollege: form.company.trim(),
        services: ['Sales Data Solutions'],
        budget: form.budget,
        timeline: form.timeline,
        preferredContact: 'WhatsApp',
        references: `${form.industry} | ${form.location} | ${form.dataType}`,
        message: finalMessage,
        source: 'Sales Data Solutions Page',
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
    <div className="salesDataPage">
      <section className="salesHero sectionPad">
        <div className="heroGlow one" />
        <div className="heroGlow two" />

        <div className="container salesHeroGrid">
          <div className="salesHeroCopy reveal">
            <a className="backHomeLink" href="/">
              <ArrowLeft size={17} /> Back to Home
            </a>

            <div className="eyebrow">Sales Data Solutions</div>

            <h1>Clean Sales Data That Helps Your Business Sell Smarter.</h1>

            <p>
              We provide structured, filtered, and dashboard-ready sales data for companies,
              startups, agencies, and local businesses. Get leads, reports, follow-up sheets,
              and sales insights in a professional format.
            </p>

            <div className="salesProofPills">
              <span><ShieldCheck size={17} /> Clean & Organized Data</span>
              <span><Filter size={17} /> Industry-wise Filtering</span>
              <span><BarChart3 size={17} /> Dashboard Ready Reports</span>
            </div>

            <div className="heroActions">
              <a className="primaryButton" href="#request-sales-data">
                Request Sales Data <ArrowRight size={18} />
              </a>
              <a className="secondaryButton" href="/start-project">
                Custom Project
              </a>
            </div>
          </div>

          <div className="salesHeroPanel reveal">
            <div className="salesPanelTop">
              <div>
                <span>Live Sales Overview</span>
                <strong>₹8.4L</strong>
                <small>Monthly tracked revenue</small>
              </div>
              <LineChart size={34} />
            </div>

            <div className="salesChartMockup">
              <span style={{ height: '48%' }} />
              <span style={{ height: '72%' }} />
              <span style={{ height: '56%' }} />
              <span style={{ height: '88%' }} />
              <span style={{ height: '64%' }} />
              <span style={{ height: '92%' }} />
            </div>

            <div className="salesPanelList">
              <p><CheckCircle2 size={15} /> Hot Leads: 248</p>
              <p><CheckCircle2 size={15} /> Follow-up Required: 84</p>
              <p><CheckCircle2 size={15} /> High Potential Areas: 12</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sectionPad">
        <div className="container">
          <div className="sectionTitle center reveal">
            <span>Available Sales Data</span>
            <h2>Data You Can Use for Growth</h2>
            <p>
              Choose the right data format for sales calling, lead generation, reports,
              dashboards, and business decisions.
            </p>
          </div>

          <div className="salesAvailabilityGrid">
            {dataCards.map(({ icon: Icon, title, text }) => (
              <article className="salesDataCard reveal" key={title}>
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

      <section className="salesIndustries sectionPad">
        <div className="container salesIndustriesGrid">
          <div className="sectionTitle reveal">
            <span>Industry Filters</span>
            <h2>Get Data According to Your Target Market</h2>
            <p>
              Aap apni company ke product/service ke hisaab se industry, city,
              category aur customer type select kar sakte ho.
            </p>
          </div>

          <div className="industryCloud reveal">
            {industries.map((industry) => (
              <span key={industry}>{industry}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="sectionPad" id="request-sales-data">
        <div className="container">
          {submittedLead && (
            <div className="successBox salesSuccess reveal">
              <div className="successIcon">
                <CheckCircle2 size={34} />
              </div>

              <div>
                <h2>Sales data request submitted successfully!</h2>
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

          <div className="salesFormGrid">
            <form className="projectFormCard salesFormCard reveal" onSubmit={handleSubmit} noValidate>
              <div className="formHeader">
                <span><Database size={18} /> Sales Data Request Form</span>
                <strong>Professional Lead Requirement</strong>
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
                  <span><Building2 size={16} /> Company / Business Name *</span>
                  <input
                    type="text"
                    placeholder="Your company name"
                    value={form.company}
                    onChange={(event) => updateField('company', event.target.value)}
                  />
                  {errors.company && <small>{errors.company}</small>}
                </label>
              </div>

              <div className="formTwoCol">
                <label className="fieldGroup">
                  <span><Target size={16} /> Target Industry *</span>
                  <select
                    value={form.industry}
                    onChange={(event) => updateField('industry', event.target.value)}
                  >
                    <option value="">Select industry</option>
                    {industries.map((industry) => (
                      <option value={industry} key={industry}>{industry}</option>
                    ))}
                  </select>
                  {errors.industry && <small>{errors.industry}</small>}
                </label>

                <label className="fieldGroup">
                  <span><MapPin size={16} /> Target Location *</span>
                  <input
                    type="text"
                    placeholder="Indore, Bhopal, MP, India etc."
                    value={form.location}
                    onChange={(event) => updateField('location', event.target.value)}
                  />
                  {errors.location && <small>{errors.location}</small>}
                </label>
              </div>

              <div className="fieldGroup">
                <span><Database size={16} /> Data Type Required *</span>

                <div className="dataTypeGrid">
                  {dataTypes.map((type) => (
                    <button
                      type="button"
                      className={form.dataType === type ? 'choiceChip active' : 'choiceChip'}
                      key={type}
                      onClick={() => updateField('dataType', type)}
                    >
                      {type}
                    </button>
                  ))}
                </div>

                {errors.dataType && <small>{errors.dataType}</small>}
              </div>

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
                  <span><Sparkles size={16} /> Timeline *</span>
                  <select
                    value={form.timeline}
                    onChange={(event) => updateField('timeline', event.target.value)}
                  >
                    <option value="">Select timeline</option>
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
                  placeholder="Aapko kis type ka sales data chahiye? Example: Indore ke coaching institutes, automobile leads, real estate customers, monthly sales report etc."
                  value={form.message}
                  onChange={(event) => updateField('message', event.target.value)}
                />
              </label>

              <button className="primaryButton submitButton" type="submit" disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="spin" size={19} /> : <Send size={18} />}
                {isSubmitting ? 'Submitting...' : 'Submit Sales Data Request'}
              </button>
            </form>

            <aside className="salesSummaryCard reveal">
              <span className="summaryLabel">Live Requirement Summary</span>

              <h3>Sales Data Brief</h3>

              <div className="summaryList">
                <div>
                  <small>Industry</small>
                  <strong>{selectedSummary.industry}</strong>
                </div>

                <div>
                  <small>Location</small>
                  <strong>{selectedSummary.location}</strong>
                </div>

                <div>
                  <small>Data Type</small>
                  <strong>{selectedSummary.dataType}</strong>
                </div>

                <div>
                  <small>Budget</small>
                  <strong>{selectedSummary.budget}</strong>
                </div>

                <div>
                  <small>Timeline</small>
                  <strong>{selectedSummary.timeline}</strong>
                </div>
              </div>

              <div className="salesNote">
                <ShieldCheck size={18} />
                <p>
                  We provide structured business-use data and dashboard-ready reports.
                  Final availability depends on your target industry and location.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
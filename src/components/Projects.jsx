import { ArrowRight, Box, CheckCircle2, CreditCard, GraduationCap, LayoutDashboard, ShoppingBag, Sparkles } from 'lucide-react';
import { projects } from '../data/siteData.js';

function handleTiltMove(event) {
  if (window.matchMedia('(hover: none), (pointer: coarse)').matches) return;

  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  const rotateX = ((centerY - y) / centerY) * 6;
  const rotateY = ((x - centerX) / centerX) * 6;

  card.style.setProperty('--mouse-x', `${x}px`);
  card.style.setProperty('--mouse-y', `${y}px`);
  card.style.transform = `perspective(1050px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.012)`;
}

function resetTilt(event) {
  const card = event.currentTarget;
  card.style.transform = '';
  card.style.removeProperty('--mouse-x');
  card.style.removeProperty('--mouse-y');
}

function CommerceMockup() {
  return (
    <div className="commerceMockup projectMockup">
      <div className="browserDots"><i /><i /><i /></div>
      <div className="commerceHero">
        <div>
          <small>Premium Store</small>
          <strong>Winter Sale</strong>
          <span>Secure checkout + SEO ready</span>
        </div>
        <ShoppingBag size={34} />
      </div>
      <div className="productGridMini">
        <span /><span /><span />
      </div>
      <div className="checkoutPill"><CreditCard size={14} /> Payment Ready</div>
    </div>
  );
}

function DashboardMockup() {
  return (
    <div className="dashboardMockup projectMockup">
      <div className="dashMiniSidebar"><span /><span /><span /><span /></div>
      <div className="dashMiniContent">
        <div className="dashMiniHeader">
          <LayoutDashboard size={15} />
          <span>Sales Overview</span>
        </div>
        <div className="kpiRow">
          <div><small>Revenue</small><strong>₹8.4L</strong></div>
          <div><small>Growth</small><strong>32%</strong></div>
        </div>
        <div className="chartArea">
          <span style={{ height: '46%' }} />
          <span style={{ height: '70%' }} />
          <span style={{ height: '55%' }} />
          <span style={{ height: '88%' }} />
          <span style={{ height: '76%' }} />
        </div>
      </div>
    </div>
  );
}

function ThreeMockup() {
  return (
    <div className="threeMockup projectMockup">
      <span className="visualBadge premiumBadge">NEW</span>
      <div className="threeOrbit one" />
      <div className="threeOrbit two" />
      <div className="crystalShape"><Box size={48} /></div>
      <Sparkles className="spark sparkOne" size={22} />
      <Sparkles className="spark sparkTwo" size={16} />
      <div className="techStackPills">
        <span>Three.js</span>
        <span>GSAP</span>
        <span>ScrollTrigger</span>
      </div>
    </div>
  );
}

function LearningMockup() {
  return (
    <div className="learningMockup projectMockup">
      <div className="learningTop">
        <GraduationCap size={22} />
        <div>
          <strong>EduHub LMS</strong>
          <span>Student progress tracking</span>
        </div>
      </div>
      <div className="coursePreview">
        <div className="videoBlock"><span /></div>
        <div className="lessonList">
          <p><CheckCircle2 size={13} /> React Basics</p>
          <p><CheckCircle2 size={13} /> Quiz Module</p>
          <p><CheckCircle2 size={13} /> Report Export</p>
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ theme }) {
  const visuals = {
    commerce: <CommerceMockup />,
    dashboard: <DashboardMockup />,
    three: <ThreeMockup />,
    learning: <LearningMockup />
  };

  return (
    <div className={`projectVisual ${theme}`}>
      {visuals[theme] ?? visuals.commerce}
    </div>
  );
}

export default function Projects() {
  return (
    <section className="sectionPad" id="work">
      <div className="container">
        <div className="workTop reveal">
          <div className="sectionTitle">
            <span>Featured Work</span>
            <h2>Projects We’re Proud Of</h2>
          </div>
          <a className="textLink" href="/start-project">View All Projects <ArrowRight size={18} /></a>
        </div>
        <div className="projectsGrid">
          {projects.map((project) => (
            <article
              className={`projectCard reveal tiltCard ${project.featured ? 'featuredProject' : ''}`}
              key={project.title}
              onMouseMove={handleTiltMove}
              onMouseLeave={resetTilt}
            >
              <div className="cardGlow" aria-hidden="true" />
              <ProjectVisual theme={project.theme} />
              <div className="projectContent">
                <span>{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <a href="/start-project">View Case Study <ArrowRight size={16} /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

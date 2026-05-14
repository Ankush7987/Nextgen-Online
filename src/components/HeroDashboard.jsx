import { BarChart3, CheckCircle2, Code2, ShieldCheck } from 'lucide-react';
import ThreeExperience from './ThreeExperience.jsx';

export default function HeroDashboard() {
  return (
    <div className="heroVisual reveal">
      <div className="dashboardCard glassCard">
        <div className="dashSidebar">
          <span className="active" />
          <span />
          <span />
          <span />
        </div>
        <div className="dashContent">
          <div className="dashTop">
            <span>NextGen Dashboard</span>
            <small>Live</small>
          </div>
          <div className="dashGrid">
            <div className="dashMetric">
              <small>Visitors</small>
              <strong>18,350</strong>
              <span>+18.2% growth</span>
              <div className="lineChart" />
            </div>
            <div className="dashMetric">
              <small>Projects</small>
              <strong>24</strong>
              <span>Active</span>
            </div>
            <div className="dashMetric traffic">
              <small>Traffic Sources</small>
              <div className="donut" />
              <span>Organic 58%</span>
            </div>
            <div className="dashMetric wide">
              <small>Performance</small>
              <strong>92<span>/100</span></strong>
              <span>Excellent score</span>
              <div className="performanceLine" />
            </div>
          </div>
        </div>
      </div>

      <ThreeExperience />

      <div className="floatingTags">
        <span><Code2 size={18} /> Web Development</span>
        <span><ShieldCheck size={18} /> Testing</span>
        <span><BarChart3 size={18} /> Analytics</span>
        <span><CheckCircle2 size={18} /> SEO Ready</span>
      </div>
    </div>
  );
}

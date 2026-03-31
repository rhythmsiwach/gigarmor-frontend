import Card from "../../../components/common/Card";

export default function RiskGauge() {
  return (
    <Card title="🧠 AI Risk Gauge" bodyClassName="content-shell">
      <div style={{ display: "flex", justifyContent: "center", padding: ".5rem 0" }}>
        <svg viewBox="0 0 200 115" width="200" height="115">
          <defs><linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stopColor="#10b981" /><stop offset="50%" stopColor="#f59e0b" /><stop offset="100%" stopColor="#ef4444" /></linearGradient></defs>
          <path d="M18 98 A82 82 0 0 1 182 98" fill="none" stroke="#1e2129" strokeWidth="12" strokeLinecap="round" />
          <path d="M18 98 A82 82 0 0 1 182 98" fill="none" stroke="url(#g1)" strokeWidth="12" strokeLinecap="round" strokeDasharray="257" strokeDashoffset="60" />
          <line x1="100" y1="98" x2="154" y2="36" stroke="var(--amber)" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="100" cy="98" r="5" fill="var(--amber)" />
          <text x="100" y="86" fill="var(--amber)" fontSize="20" fontWeight="900" fontFamily="Barlow Condensed" textAnchor="middle">78</text>
        </svg>
      </div>
    </Card>
  );
}

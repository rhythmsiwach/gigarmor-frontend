import { Link } from "react-router-dom";
import "./Home.styles.css";
import Button from "../../components/common/Button";

export default function HomePage() {
  const stats = [["2,418","Riders Protected"],["5","Auto Triggers"],["₹18.2L","Payouts Disbursed"],["<4min","Avg Payout Time"]];
  const cards = [
    ["📝","Registration Flow","4-step onboarding: identity → zone selection → premium preview → KYC + UPI setup."],
    ["📋","Policy Management","View active policy, coverage details, renewal schedule, payout history and ML factor breakdown."],
    ["🧠","AI Premium Engine","ML model adjusts premium using 6 hyper-local risk factors."],
    ["⚡","5 Automated Triggers","Rain, AQI, heatwave, traffic shutdown and curfew alert automation."],
    ["🚀","Zero-Touch Claims","No forms. No photos. Trigger fires → GPS verified → payout sent to UPI."],
    ["🛡️","Fraud Defense","GPS geofencing, spike detection and trust scoring reduce coordinated abuse."]
  ];

  return (
    <div style={{ paddingBottom: "4rem", position: "relative", zIndex: 1 }}>
      <div className="hero">
        <div className="hero-eye">Parametric Income Protection · Phase 2</div>
        <div className="hero-h"><div>Gig</div><div><span className="acc">Armor</span></div></div>
        <p className="hero-sub">AI-driven weekly income protection for Swiggy and Zomato delivery partners.</p>
        <div className="hero-ctas">
          <Link to="/register"><Button>Get Protected →</Button></Link>
          <Link to="/claims"><Button variant="ghost">See Zero-Touch Claims</Button></Link>
          <Link to="/premium"><Button variant="ghost">AI Premium Engine</Button></Link>
        </div>
        <div className="hero-stats">
          {stats.map(([n, l]) => <div key={l} className="hs"><div className="hs-n">{n}</div><div className="hs-l">{l}</div></div>)}
        </div>
      </div>
      <div className="phase2-banner">
        <span className="phase2-badge">Phase 2</span>
        <div>
          <div style={{ fontWeight: 600, fontSize: ".95rem", marginBottom: 3 }}>New in this release: Full automation + ML pricing engine</div>
          <div style={{ fontSize: ".8rem", color: "var(--t2)" }}>Registration flow · Policy management · Dynamic ML premiums · 5 API triggers · Zero-touch claims</div>
        </div>
        <Link to="/register" style={{ marginLeft: "auto" }}><Button>Get Started</Button></Link>
      </div>
      <div className="content-shell">
        <div style={{ marginBottom: "1.5rem" }}><div className="sec-label">Core Modules</div><div className="sec-title">What's Built</div></div>
        <div className="features-grid">
          {cards.map(([icon, title, desc]) => (
            <div className="fc" key={title}>
              <div className="fc-icon">{icon}</div>
              <div className="fc-title">{title}</div>
              <div className="fc-desc">{desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

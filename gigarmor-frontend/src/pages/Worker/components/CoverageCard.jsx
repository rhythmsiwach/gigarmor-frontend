import Card from "../../../components/common/Card";

export default function CoverageCard() {
  return (
    <Card title="🛡️ Active Coverage" right={<span className="chip chip-paid">Active</span>} bodyClassName="content-shell">
      <div className="split-2">
        <div><div className="ga-label">Premium</div><div style={{ fontFamily: "var(--fd)", fontSize: "1.3rem", color: "var(--amber)" }}>₹84</div></div>
        <div><div className="ga-label">Max Payout</div><div style={{ fontFamily: "var(--fd)", fontSize: "1.3rem", color: "var(--green)" }}>₹850</div></div>
        <div><div className="ga-label">Zone</div><div style={{ fontFamily: "var(--fd)", fontSize: "1.3rem" }}>Zone 4</div></div>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: ".72rem", color: "var(--t2)" }}><span>Week 3 of 4 — Day 4</span><span style={{ color: "var(--amber)" }}>57%</span></div>
        <div className="progress-bar"><div className="progress-fill" style={{ width: "57%", background: "linear-gradient(90deg,var(--amber),var(--amber-g))" }} /></div>
      </div>
    </Card>
  );
}

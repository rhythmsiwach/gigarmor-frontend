import { Link } from "react-router-dom";
import Card from "../../../components/common/Card";
import Button from "../../../components/common/Button";

export default function Step5Success({ selectedZone, policyId }) {
  return (
    <Card bodyClassName="content-shell">
      <div style={{ textAlign: "center", padding: "2rem 0" }}>
        <div style={{ fontSize: "2rem", color: "var(--green)" }}>✓</div>
        <div style={{ fontFamily: "var(--fd)", fontSize: "2.5rem", fontWeight: 900, textTransform: "uppercase", color: "var(--green)" }}>Coverage Activated!</div>
        <div style={{ color: "var(--t2)", margin: "1rem 0" }}>Your GigArmor protection plan is now live.</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", maxWidth: 440, margin: "1rem auto" }}>
          {[[`₹${selectedZone.premium}`,"PREMIUM/WEEK","var(--amber)"],[`₹${selectedZone.premium * 10}`,"MAX PAYOUT","var(--green)"],["24hr","ACTIVE IN","var(--blue)"]].map(([v,l,c]) => (
            <div key={l} style={{ background: "var(--bg-el)", borderRadius: 9, padding: "1rem" }}>
              <div style={{ fontFamily: "var(--fd)", fontSize: "1.5rem", fontWeight: 900, color: c }}>{v}</div>
              <div style={{ fontSize: ".65rem", color: "var(--t2)", fontFamily: "var(--fm)" }}>{l}</div>
            </div>
          ))}
        </div>
        <div className="mono" style={{ color: "var(--t3)", marginTop: ".5rem" }}>Policy ID: GIG-2025-{policyId}</div>
        <Link to="/policy"><Button className="fu" style={{ marginTop: "1rem" }}>View My Policy →</Button></Link>
      </div>
    </Card>
  );
}

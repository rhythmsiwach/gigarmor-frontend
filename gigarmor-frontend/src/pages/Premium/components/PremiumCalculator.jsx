import Card from "../../../components/common/Card";

export default function PremiumCalculator({ premium }) {
  return (
    <Card bodyClassName="content-shell">
      <div className="card-title" style={{ marginBottom: "1rem" }}>🧠 ML Model Output — Live Calculation</div>
      <div style={{ textAlign: "center", padding: "2rem 0" }}>
        <div className="ga-label">Calculated Weekly Premium</div>
        <div style={{ fontFamily: "var(--fd)", fontSize: "5rem", color: "var(--amber)" }}>₹{premium}</div>
        <div className="mono" style={{ color: "var(--t2)" }}>Base: ₹58 + risk adjustments</div>
      </div>
    </Card>
  );
}

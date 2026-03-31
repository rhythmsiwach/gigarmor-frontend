import Card from "../../../components/common/Card";

const factors = [
  ["🌧️","Rainfall history (82mm avg, Zone 4)","+₹18","adj-up"],
  ["🌫️","AQI trend (218 avg, above threshold)","+₹12","adj-up"],
  ["🌡️","Heat index (36°C avg, watchlist)","+₹8","adj-up"],
  ["🚦","Traffic/curfew frequency (low)","+₹2","adj-neutral"],
  ["✅","Clean claim history (0 fraud flags)","-₹8","adj-down"],
  ["🏅","Trust score 87/100","-₹6","adj-down"]
];

export default function FactorAdjustments({ premium }) {
  return (
    <Card title="Premium Adjustment Factors" right={<span className="tag tag-ai">ML Weighted</span>} bodyClassName="content-shell">
      {factors.map(([icon, label, val, cls]) => (
        <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "9px 13px", background: "var(--bg-el)", borderRadius: 8, marginBottom: 8 }}>
          <div>{icon} {label}</div>
          <span className={cls}>{val}</span>
        </div>
      ))}
      <div style={{ marginTop: "1rem", display: "flex", justifyContent: "space-between" }}>
        <span style={{ color: "var(--t2)" }}>Total</span>
        <span style={{ fontFamily: "var(--fd)", fontSize: "1.5rem", color: "var(--amber)" }}>₹{premium}/week</span>
      </div>
    </Card>
  );
}

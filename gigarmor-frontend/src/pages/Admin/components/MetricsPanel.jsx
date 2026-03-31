export default function MetricsPanel() {
  const items = [
    ["Active Partners","2,418","var(--amber)","↑ +142 this week"],
    ["Weekly Premiums","₹1.62L","var(--green)","↑ +8.2% WoW"],
    ["Payouts This Week","₹94.2K","var(--red)","↑ High risk week"],
    ["Fund Reserve","₹8.4L","var(--blue)","58% utilization"],
    ["ML Accuracy","94.2%","var(--cyan)","↑ Confidence"]
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 1, background: "var(--bdr)", borderBottom: "1px solid var(--bdr)" }}>
      {items.map(([label, value, color, delta]) => (
        <div key={label} style={{ background: "var(--bg-card)", padding: "1.1rem 1.3rem" }}>
          <div className="ga-label">{label}</div>
          <div style={{ fontFamily: "var(--fd)", fontSize: "2rem", color }}>{value}</div>
          <div className="mono" style={{ fontSize: ".65rem", color: "var(--t2)" }}>{delta}</div>
        </div>
      ))}
    </div>
  );
}

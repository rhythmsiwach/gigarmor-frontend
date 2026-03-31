import Card from "../../../components/common/Card";

const sliders = [
  { id: "rain", label: "🌧️ Rainfall (mm/hr)", min: 0, max: 150 },
  { id: "aqi", label: "🌫️ AQI Level", min: 0, max: 500 },
  { id: "heat", label: "🌡️ Temperature (°C)", min: 15, max: 50 },
  { id: "trust", label: "🏅 Trust Score", min: 0, max: 100 },
  { id: "history", label: "📋 Claim History (months clean)", min: 0, max: 12 },
  { id: "traffic", label: "🚦 Curfew Events", min: 0, max: 10 }
];

export default function RiskSliders({ vals, setVals, premium }) {
  const pct = (v, min, max) => `${((v - min) / (max - min) * 100).toFixed(1)}%`;
  return (
    <Card title="Simulate Risk Factors" right={<span className="tag tag-ai">Interactive</span>} bodyClassName="content-shell">
      {sliders.map(({ id, label, min, max }) => (
        <div key={id} style={{ marginBottom: "1rem" }}>
          <label className="ga-label">{label} <span style={{ color: "var(--amber)" }}>{vals[id]}</span></label>
          <input
            type="range"
            min={min}
            max={max}
            value={vals[id]}
            onChange={(e) => setVals((prev) => ({ ...prev, [id]: Number(e.target.value) }))}
            style={{ width: "100%", accentColor: "var(--amber)" }}
          />
          <div className="mono" style={{ fontSize: ".65rem", color: "var(--t3)" }}>{pct(vals[id], min, max)}</div>
        </div>
      ))}
      <div style={{ textAlign: "center", padding: "1rem", background: "rgba(245,158,11,.07)", border: "1px solid rgba(245,158,11,.2)", borderRadius: 9 }}>
        <div className="ga-label">Simulated Premium</div>
        <div style={{ fontFamily: "var(--fd)", fontSize: "3rem", color: "var(--amber)" }}>₹{premium}</div>
      </div>
    </Card>
  );
}

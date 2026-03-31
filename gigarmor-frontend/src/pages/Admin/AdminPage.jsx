import MetricsPanel from "./components/MetricsPanel";
import Heatmap from "./components/Heatmap";
import FraudTable from "./components/FraudTable";
import Card from "../../components/common/Card";

export default function AdminPage() {
  const zones = [
    ["Zone 4 – Koramangala","78%","var(--red)"],
    ["Zone 2 – Bellandur","72%","var(--red)"],
    ["Zone 7 – Whitefield","54%","var(--amber)"],
    ["Zone 9 – E-City","48%","var(--amber)"],
    ["Zone 12 – HSR Layout","22%","var(--green)"],
    ["Zone 1 – Indiranagar","18%","var(--green)"]
  ];

  return (
    <div>
      <div style={{ background: "var(--bg-panel)", borderBottom: "1px solid var(--bdr)", padding: ".9rem 1.5rem" }}>
        <div style={{ fontFamily: "var(--fd)", fontSize: "1.1rem", fontWeight: 900, textTransform: "uppercase" }}>Admin Control Center</div>
        <div className="mono" style={{ fontSize: ".62rem", color: "var(--t2)" }}>GigArmor Operations · Week 13, FY2025-26</div>
      </div>
      <MetricsPanel />
      <div className="content-shell">
        <div className="split-2">
          <Card title="Zone Risk Levels" bodyClassName="content-shell">
            {zones.map(([name, width, color]) => (
              <div key={name} style={{ display: "flex", alignItems: "center", gap: 8, padding: "9px 0", borderBottom: "1px solid var(--bdr)" }}>
                <div style={{ width: 140 }}>{name}</div>
                <div style={{ flex: 1, height: 3, background: "var(--bg-el)", borderRadius: 2 }}><div style={{ width, height: 3, background: color, borderRadius: 2 }} /></div>
                <span className="mono" style={{ color }}>{width}</span>
              </div>
            ))}
          </Card>
          <Heatmap />
        </div>
        <div style={{ marginTop: "1rem" }}><FraudTable /></div>
      </div>
    </div>
  );
}

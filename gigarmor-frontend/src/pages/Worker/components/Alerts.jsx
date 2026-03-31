export default function Alerts({ alerts }) {
  return (
    <div>
      {alerts.map(([cls, icon, msg, sub]) => (
        <div key={msg} style={{ display: "flex", alignItems: "flex-start", gap: 9, padding: "10px 13px", borderRadius: 8, fontSize: ".8rem", borderLeft: `3px solid ${cls === "danger" ? "var(--red)" : "var(--amber)"}`, background: cls === "danger" ? "rgba(239,68,68,.06)" : "rgba(245,158,11,.06)", marginBottom: 7 }}>
          <span>{icon}</span>
          <div><strong>{msg}</strong><div className="mono" style={{ fontSize: ".62rem", color: "var(--t3)", marginTop: 2 }}>{sub}</div></div>
        </div>
      ))}
    </div>
  );
}

export default function ClaimSteps({ steps }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 0, margin: "1rem 0" }}>
      {steps.map((step, i) => (
        <div key={step.label} style={{ display: "flex", alignItems: "center", flex: 1 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", display: "grid", placeItems: "center", border: `2px solid ${step.state === "done" ? "var(--green)" : step.state === "active" ? "var(--amber)" : "var(--bdr2)"}`, background: step.state === "done" ? "var(--green)" : step.state === "active" ? "var(--amber)" : "transparent", color: step.state ? "#000" : "var(--t2)" }}>{step.state === "done" ? "✓" : i + 1}</div>
            <div style={{ fontSize: ".62rem", color: "var(--t2)", marginTop: 4, textAlign: "center" }}>{step.label}</div>
          </div>
          {i < steps.length - 1 && <div style={{ flex: 1, height: 2, background: step.state === "done" ? "var(--green)" : "var(--bdr)" }} />}
        </div>
      ))}
    </div>
  );
}

import Button from "../../../components/common/Button";

export default function ZeroTouchDemo({ ztState, runDemo }) {
  const stepState = (s) => s === 2 ? { bg: "rgba(16,185,129,.05)", border: "1px solid rgba(16,185,129,.15)" } : s === 1 ? { bg: "rgba(245,158,11,.07)", border: "1px solid rgba(245,158,11,.2)" } : { bg: "var(--bg-el)", border: "1px solid var(--bdr)" };
  const labels = [
    ["API Trigger Detected","Rain 82mm/hr — above threshold"],
    ["GPS Geofence Check","Verifying worker is in Zone 4"],
    ["Multi-Source Verification","Cross-checking 3 weather APIs"],
    ["AI Fraud Score","Score: 18 — LOW RISK ✓"],
    ["UPI Payout Sent","₹210 → rajan@upi"]
  ];
  return (
    <div>
      {labels.map(([title, sub], i) => (
        <div key={title} style={{ display: "flex", gap: 10, padding: "10px 12px", borderRadius: 8, marginBottom: 8, ...stepState(ztState.steps[i]) }}>
          <div style={{ width: 24, height: 24, borderRadius: "50%", display: "grid", placeItems: "center", background: "var(--bg-card)", border: "1px solid var(--bdr)" }}>{i + 1}</div>
          <div><div style={{ fontWeight: 500 }}>{title}</div><div style={{ fontSize: ".72rem", color: "var(--t2)" }}>{sub}</div></div>
        </div>
      ))}
      {ztState.showPayout && (
        <div style={{ textAlign: "center", padding: "1rem 0" }}>
          <div style={{ fontFamily: "var(--fd)", fontSize: "3.5rem", color: "var(--green)" }}>₹210</div>
          <div className="ga-label">Paid to UPI</div>
        </div>
      )}
      <Button className="fu" style={{ width: "100%", marginTop: "1rem" }} onClick={runDemo}>{ztState.running ? "Running..." : ztState.showPayout ? "▶ Run Again" : "▶ Run Zero-Touch Demo"}</Button>
    </div>
  );
}

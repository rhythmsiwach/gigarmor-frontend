import Button from "../../../components/common/Button";
import Card from "../../../components/common/Card";

export default function PolicyCard({ title, subtitle, status, premium, payout, claims, progress, accent = "var(--green)", paused = false }) {
  return (
    <Card className="policy-card" bodyClassName="content-shell">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
        <div><div style={{ fontFamily: "var(--fd)", fontSize: "1.1rem", fontWeight: 900, textTransform: "uppercase" }}>{title}</div><div className="mono" style={{ fontSize: ".65rem", color: "var(--t2)" }}>{subtitle}</div></div>
        <span className={`chip ${paused ? "chip-pend" : "chip-paid"}`}>{status}</span>
      </div>
      <div className="split-2">
        <div><div className="ga-label">Weekly Premium</div><div style={{ fontFamily: "var(--fd)", fontSize: "1.4rem", color: "var(--amber)" }}>{premium}</div></div>
        <div><div className="ga-label">Max Payout</div><div style={{ fontFamily: "var(--fd)", fontSize: "1.4rem", color: "var(--green)" }}>{payout}</div></div>
        <div><div className="ga-label">Claims (MTD)</div><div style={{ fontFamily: "var(--fd)", fontSize: "1.4rem", color: "var(--blue)" }}>{claims}</div></div>
      </div>
      <div style={{ marginTop: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4, fontSize: ".72rem", color: "var(--t2)" }}><span>Policy progress</span><span style={{ color: accent }}>{progress}%</span></div>
        <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%`, background: accent }} /></div>
      </div>
      <div style={{ display: "flex", gap: 8, marginTop: "1rem" }}>
        <Button variant={paused ? "success" : "ghost"}>{paused ? "Resume Policy" : "Pause Policy"}</Button>
        <Button>View Claims</Button>
      </div>
    </Card>
  );
}

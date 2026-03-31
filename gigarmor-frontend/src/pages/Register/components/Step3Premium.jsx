import Card from "../../../components/common/Card";
import Button from "../../../components/common/Button";

export default function Step3Premium({ selectedZone, onBack, onNext }) {
  return (
    <Card title="Step 3 — AI Premium Preview" right={<span className="tag tag-ai">ML Calculated</span>} bodyClassName="content-shell">
      <div style={{ background: "linear-gradient(135deg,rgba(245,158,11,.08),rgba(245,158,11,.03))", border: "1px solid rgba(245,158,11,.2)", borderRadius: 10, padding: "1.3rem 1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <div><div className="ga-label">Weekly Premium</div><div style={{ fontFamily: "var(--fd)", fontSize: "1.7rem", color: "var(--amber)" }}>₹{selectedZone.premium}</div></div>
          <div><div className="ga-label">Max Weekly Payout</div><div style={{ fontFamily: "var(--fd)", fontSize: "1.7rem", color: "var(--green)" }}>₹{selectedZone.premium * 10}</div></div>
          <div><div className="ga-label">Zone Risk</div><div style={{ fontFamily: "var(--fd)", fontSize: "1.7rem", color: selectedZone.risk === "HIGH" ? "var(--red)" : selectedZone.risk === "MED" ? "var(--amber)" : "var(--green)" }}>{selectedZone.risk}</div></div>
        </div>
      </div>
      <div style={{ marginTop: "1rem", padding: "1rem", background: "var(--bg-el)", borderRadius: 8 }}>
        <div className="form-grid-2">
          <div><div className="ga-label">Coverage Triggers</div><div style={{ fontSize: ".78rem", lineHeight: 1.8 }}>Rainfall &gt; 50mm/hr<br />AQI &gt; 200<br />Temp &gt; 42°C<br />Traffic shutdown<br />Curfew</div></div>
          <div><div className="ga-label">Plan Details</div><div style={{ fontSize: ".78rem", lineHeight: 1.8 }}>Weekly cycle<br />Partial-day compensation<br />Automatic UPI payout<br />Zero manual claims<br />Fraud-protected</div></div>
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem" }}>
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <Button onClick={onNext}>Next: KYC & Payment →</Button>
      </div>
    </Card>
  );
}

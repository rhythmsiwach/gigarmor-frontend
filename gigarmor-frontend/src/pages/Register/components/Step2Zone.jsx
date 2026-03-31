import Card from "../../../components/common/Card";
import Button from "../../../components/common/Button";

export default function Step2Zone({ selectedZone, setSelectedZone, zones, onBack, onNext }) {
  return (
    <Card title="Step 2 — Delivery Zone Selection" right={<span className="tag tag-ai">AI Risk-Scored</span>} bodyClassName="content-shell">
      <p style={{ fontSize: ".82rem", color: "var(--t2)", marginBottom: "1rem" }}>Our AI analyses historical disruption data to assign a risk score to each zone.</p>
      <div className="form-grid-2">
        {zones.map((z) => (
          <div key={z.id} onClick={() => setSelectedZone(z)} style={{ border: `2px solid ${selectedZone.id === z.id ? "var(--amber)" : "var(--bdr)"}`, borderRadius: 9, padding: 12, cursor: "pointer", background: selectedZone.id === z.id ? "rgba(245,158,11,.06)" : "transparent" }}>
            <div style={{ fontWeight: 600, fontSize: ".88rem" }}>{z.name}</div>
            <div style={{ fontFamily: "var(--fm)", fontSize: ".65rem", color: "var(--t2)", marginTop: 3 }}>{z.meta}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem" }}>
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <Button onClick={onNext}>Next: Preview Plan →</Button>
      </div>
    </Card>
  );
}

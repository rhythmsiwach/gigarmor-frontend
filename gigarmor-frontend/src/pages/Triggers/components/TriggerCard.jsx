import Button from "../../../components/common/Button";
import Card from "../../../components/common/Card";
import TimelineGraph from "./TimelineGraph";

export default function TriggerCard({ trigger, onSimulate }) {
  return (
    <Card bodyClassName="content-shell">
      <div style={{ display: "flex", justifyContent: "space-between", gap: 16, alignItems: "flex-start" }}>
        <div>
          <div style={{ fontFamily: "var(--fd)", fontSize: "1rem", fontWeight: 800, textTransform: "uppercase" }}>{trigger.icon} {trigger.name}</div>
          <div className="mono" style={{ fontSize: ".62rem", color: "var(--t2)", marginTop: 2 }}>{trigger.api}</div>
        </div>
        <div style={{ textAlign: "right" }}>
          <span className={`chip ${trigger.chipClass}`}>{trigger.chipLabel}</span>
          <div className="mono" style={{ fontSize: ".62rem", color: "var(--t2)", marginTop: 3 }}>{trigger.time}</div>
        </div>
      </div>
      <div className="split-2" style={{ marginTop: "1rem" }}>
        {trigger.metrics.map(([l, v, c]) => (
          <div key={l}><div className="ga-label">{l}</div><div style={{ fontFamily: "var(--fd)", fontSize: "1.1rem", color: c || "var(--t1)" }}>{v}</div></div>
        ))}
      </div>
      {trigger.bars && <TimelineGraph bars={trigger.bars} />}
      <div style={{ marginTop: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
        <span className="mono" style={{ fontSize: ".65rem", color: "var(--t2)" }}>{trigger.footer}</span>
        <Button variant="danger" onClick={() => onSimulate(...trigger.simArgs)}>Simulate Trigger</Button>
      </div>
    </Card>
  );
}

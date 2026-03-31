import Card from "../../../components/common/Card";
import Dot from "../../../components/visuals/Dot";

export default function TriggerLog({ logs }) {
  return (
    <Card title="📋 Live Trigger Log" right={<Dot color="r" />} bodyClassName="content-shell">
      <div style={{ maxHeight: 500, overflowY: "auto" }}>
        {logs.map((log) => (
          <div key={log.id} style={{ padding: "10px 12px", background: "var(--bg-card)", border: "1px solid var(--bdr)", borderRadius: 8, fontSize: ".78rem", display: "flex", gap: 8, marginBottom: 6 }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: log.c, marginTop: 4 }} />
            <div>
              <div>{log.msg}</div>
              <div className="mono" style={{ fontSize: ".62rem", color: "var(--t2)" }}>{log.t}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

import Card from "../../../components/common/Card";

export default function Heatmap() {
  const heatData = [1,0,2,3,1,4,5,2,1,3,4,2,3,4,0,2,1,3,5,4,3,3,4,5,4,3,2,1,4,3,2,3,4,5,4,2,1,3,2,1,4,3,4,5,4,3,2,1,2];
  const bg = ["var(--bg-el)","#78350f","#92400e","#b45309","var(--amber)","var(--amber-g)"];
  return (
    <Card title="Disruption Heatmap" bodyClassName="content-shell">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3 }}>
        {heatData.map((v, i) => <div key={i} style={{ aspectRatio: 1, borderRadius: 3, background: bg[v] }} />)}
      </div>
    </Card>
  );
}

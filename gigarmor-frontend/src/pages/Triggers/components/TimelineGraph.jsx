export default function TimelineGraph({ bars = [] }) {
  return (
    <div style={{ display: "flex", gap: 4, marginTop: "1rem" }}>
      {bars.map((h, i) => (
        <div key={i} style={{ flex: 1, height: 28, background: "var(--bg-el)", borderRadius: 3, position: "relative" }}>
          <div style={{ position: "absolute", inset: "auto 0 0 0", height: `${h}%`, background: i >= 6 ? "var(--red)" : "var(--amber)", borderRadius: 3 }} />
        </div>
      ))}
    </div>
  );
}

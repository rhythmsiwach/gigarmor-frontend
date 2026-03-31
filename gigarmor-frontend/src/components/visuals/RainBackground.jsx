import "./visuals.css";

export default function RainBackground() {
  const drops = Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    height: `${Math.random() * 60 + 20}px`,
    duration: `${Math.random() * 2 + 1.5}s`,
    delay: `${Math.random() * 3}s`,
    opacity: Math.random() * 0.3 + 0.1
  }));

  return (
    <div className="rain-bg">
      {drops.map((d) => (
        <div
          key={d.id}
          className="raindrop"
          style={{ left: d.left, height: d.height, opacity: d.opacity, animationDuration: d.duration, animationDelay: d.delay, top: `-${d.height}` }}
        />
      ))}
    </div>
  );
}

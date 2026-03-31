import "./common.css";

export default function Card({ title, right, className = "", bodyClassName = "", children }) {
  return (
    <div className={`card ${className}`.trim()}>
      {(title || right) && <div className="card-hd"><div className="card-title">{title}</div>{right}</div>}
      <div className={bodyClassName}>{children}</div>
    </div>
  );
}

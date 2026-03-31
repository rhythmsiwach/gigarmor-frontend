import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./layout.css";

const items = [
  { label: "Dashboard", route: "/worker", icon: "📊" },
  { label: "My Coverage", route: "/policy", icon: "🛡️" },
  { label: "Claims & Payouts", route: "/claims", icon: "💸" },
  { label: "Premium Engine", route: "/premium", icon: "🧠" },
  { label: "Live Triggers", route: "/triggers", icon: "⚡" }
];

export default function Sidebar() {
  const { user } = useAuth();
  return (
    <aside className="sidebar">
      <div className="worker-profile">
        <div className="wa">RS</div>
        <div style={{ fontWeight: 600, fontSize: ".9rem" }}>{user.name}</div>
        <div style={{ fontFamily: "var(--fm)", fontSize: ".68rem", color: "var(--t2)", marginTop: 1 }}>{user.riderId}</div>
        <div style={{ marginTop: 9 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: ".65rem", color: "var(--t2)", marginBottom: 4 }}>
            <span>Trust Score</span><span style={{ color: "var(--green)" }}>{user.trust}</span>
          </div>
          <div className="trust-bar-container"><div className="trust-fill" /></div>
        </div>
      </div>
      <div className="snav">
        {items.map((item) => (
          <NavLink key={item.route} to={item.route} className={({ isActive }) => `sni ${isActive ? "active" : ""}`}>
            <span style={{ width: 18 }}>{item.icon}</span>{item.label}
          </NavLink>
        ))}
      </div>
    </aside>
  );
}

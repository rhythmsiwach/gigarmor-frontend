import { NavLink } from "react-router-dom";
import { PAGES } from "../../utils/constants";
import "../common/common.css";
import "./layout.css";

export default function Navbar() {
  return (
    <nav className="ga-nav">
      <div className="nav-logo"><div className="logo-hex">⬡</div>GigArmor</div>
      <div className="nav-tabs">
        {PAGES.map((item) => (
          <NavLink
            key={item.key}
            to={item.route}
            className={({ isActive }) => `nt ${isActive ? "active" : ""}`}
          >
            {item.label}
            {item.badge && <span className="nbadge">{item.badge}</span>}
            {item.count && <span className="nbadge">{item.count}</span>}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

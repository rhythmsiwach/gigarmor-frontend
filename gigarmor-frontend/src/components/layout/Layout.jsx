import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import RainBackground from "../visuals/RainBackground";

export default function Layout() {
  const location = useLocation();
  const showSidebar = location.pathname === "/worker";

  return (
    <div className="ga-root">
      <RainBackground />
      <Navbar />
      {showSidebar ? (
        <div className="worker-layout">
          <Sidebar />
          <main className="worker-main"><Outlet /></main>
        </div>
      ) : (
        <main><Outlet /></main>
      )}
    </div>
  );
}

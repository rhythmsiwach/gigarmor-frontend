import Card from "../../components/common/Card";
import useClaims from "../../hooks/useClaims";
import ClaimCard from "./components/ClaimCard";
import ZeroTouchDemo from "./components/ZeroTouchDemo";

export default function ClaimsPage() {
  const { ztState, runDemo } = useClaims();

  return (
    <div className="content-shell">
      <div style={{ marginBottom: "1.5rem" }}><div className="sec-label">Zero-Touch Process</div><div className="sec-title">Claims Management</div></div>
      <div className="split-2" style={{ gridTemplateColumns: "1fr 340px" }}>
        <div className="stack">
          <div style={{ background: "linear-gradient(135deg,rgba(16,185,129,.08),rgba(6,182,212,.05))", border: "1px solid rgba(16,185,129,.25)", borderRadius: 10, padding: "1.2rem 1.4rem" }}>
            <div style={{ fontFamily: "var(--fd)", fontSize: "1.1rem", fontWeight: 800, textTransform: "uppercase", color: "var(--green)" }}>Zero-Touch Claims — No Action Required</div>
            <div style={{ fontSize: ".8rem", color: "var(--t2)", marginTop: 2 }}>When a trigger fires, GigArmor automatically verifies GPS, scores fraud risk and pays to UPI.</div>
          </div>
          <ClaimCard title="🌧️ Heavy Rainfall — Zone 4, Koramangala" meta="CLM-8821 · 30 Mar 2025, 14:32 · AUTO-TRIGGERED" amount="₹210" status="chip-pend">
            <div className="split-2">
              <div><div className="ga-label">Trigger Source</div><div>OpenWeatherMap + IMD</div></div>
              <div><div className="ga-label">GPS Zone Match</div><div style={{ color: "var(--green)" }}>Confirmed — Zone 4</div></div>
            </div>
          </ClaimCard>
          <ClaimCard title="🌡️ Heatwave — Zone 4, 42°C" meta="CLM-8714 · 22 Mar 2025, 11:00" amount="₹180" status="chip-paid" color="g">
            <div style={{ marginTop: ".8rem", padding: ".8rem", background: "var(--green-d)", borderRadius: 8, color: "var(--green)" }}>₹180 paid to rajan@upi on 22 Mar 2025 at 11:03:44 IST.</div>
          </ClaimCard>
          <ClaimCard title="🌫️ AQI Spike — Zone 4" meta="CLM-8603 · 15 Mar 2025 · FRAUD FLAG" amount="₹230" status="chip-flag" color="r">
            <div style={{ padding: ".9rem", background: "var(--red-d)", borderRadius: 8, color: "var(--red)" }}>Fraud Flag: GPS zone boundary mismatch. Claim delayed for manual review.</div>
          </ClaimCard>
        </div>
        <Card title="Zero-Touch Demo" right={<span className="tag tag-new">Live Sim</span>} bodyClassName="content-shell">
          <ZeroTouchDemo ztState={ztState} runDemo={runDemo} />
        </Card>
      </div>
    </div>
  );
}

import Card from "../../../components/common/Card";
import Dot from "../../../components/visuals/Dot";
import ClaimSteps from "./ClaimSteps";

export default function ClaimCard({ title, meta, amount, status, color = "a", children }) {
  const stepData = [
    { label: "Trigger Verified", state: "done" },
    { label: "GPS Confirmed", state: "done" },
    { label: "Fraud Scored", state: "done" },
    { label: "Payout Queued", state: "active" },
    { label: "UPI Sent", state: "" }
  ];

  return (
    <Card bodyClassName="content-shell">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <div style={{ display: "flex", gap: 10 }}><Dot color={color} /><div><div style={{ fontWeight: 600, fontSize: ".88rem" }}>{title}</div><div className="mono" style={{ fontSize: ".65rem", color: "var(--t2)" }}>{meta}</div></div></div>
        <div style={{ textAlign: "right" }}><div style={{ fontFamily: "var(--fd)", fontSize: "1.4rem", fontWeight: 800, color: color === "r" ? "var(--red)" : color === "g" ? "var(--green)" : "var(--amber)" }}>{amount}</div><span className={`chip ${status}`}>{status === "chip-paid" ? "Paid" : status === "chip-flag" ? "Flagged" : "Processing"}</span></div>
      </div>
      <ClaimSteps steps={stepData} />
      {children}
    </Card>
  );
}

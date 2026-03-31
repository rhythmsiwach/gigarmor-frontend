import "./policy.css";
import Card from "../../components/common/Card";
import PolicyCard from "./components/PolicyCard";
import PayoutTable from "./components/PayoutTable";
import { payoutRows } from "../../utils/constants";

export default function PolicyPage() {
  return (
    <div className="content-shell">
      <div style={{ marginBottom: "1.5rem" }}><div className="sec-label">Insurance</div><div className="sec-title">Policy Management</div></div>
      <div className="split-2">
        <PolicyCard title="Zone 4 – Koramangala" subtitle="POL-GIG-2025-08821 · Zomato" status="Active" premium="₹84" payout="₹850" claims="3" progress={57} accent="linear-gradient(90deg,var(--amber),var(--amber-g))" />
        <PolicyCard title="Zone 12 – HSR Layout" subtitle="POL-GIG-2025-07102 · Swiggy" status="Paused" premium="₹45" payout="₹420" claims="1" progress={71} accent="var(--amber)" paused />
      </div>
      <Card title="Payout History — All Policies" right={<span className="tag tag-live">Auto-logged</span>}>
        <PayoutTable rows={payoutRows} />
      </Card>
    </div>
  );
}

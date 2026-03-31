import Card from "../../../components/common/Card";
import Input from "../../../components/common/Input";
import Button from "../../../components/common/Button";

export default function Step4KYC({ selectedZone, activating, onBack, onActivate }) {
  return (
    <Card title="Step 4 — KYC & UPI Setup" right={<span className="tag tag-live">Final Step</span>} bodyClassName="content-shell">
      <div className="form-grid-2">
        <Input label="UPI ID for Payouts" placeholder="yourname@upi" />
        <Input label="Aadhaar (Last 4 digits)" placeholder="5432" maxLength={4} />
        <Input label="Bank Account (Optional)" placeholder="For fallback transfer" />
        <Input label="Emergency Contact" type="tel" placeholder="+91 xxxxx xxxxx" />
      </div>
      <div style={{ background: "rgba(16,185,129,.06)", border: "1px solid rgba(16,185,129,.2)", borderRadius: 9, padding: "1rem", marginBottom: "1rem" }}>Your Aadhaar is only used for identity verification. We store only the last 4 digits.</div>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <Button variant="ghost" onClick={onBack}>← Back</Button>
        <Button onClick={onActivate}>{activating ? "Activating..." : `Activate Coverage — ₹${selectedZone.premium}/week →`}</Button>
      </div>
    </Card>
  );
}

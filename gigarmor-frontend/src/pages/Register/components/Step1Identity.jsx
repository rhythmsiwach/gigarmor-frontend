import Card from "../../../components/common/Card";
import Input from "../../../components/common/Input";
import Select from "../../../components/common/Select";
import Button from "../../../components/common/Button";

export default function Step1Identity({ onNext }) {
  return (
    <Card title="Step 1 — Partner Identity" right={<span className="tag tag-live">Required</span>} bodyClassName="content-shell">
      <div className="form-grid-2">
        <Input label="Full Name" placeholder="Rajan Singh" />
        <Input label="Mobile Number" type="tel" placeholder="+91 98765 43210" />
        <Select label="Delivery Platform" options={["Swiggy","Zomato","Both"]} />
        <Input label="Rider ID" placeholder="ZMTO-BLR-28841" />
        <Select label="City" options={["Bengaluru","Mumbai","Delhi","Chennai","Hyderabad"]} />
        <Select label="Years of Experience" options={["Less than 1 year","1–3 years","3–5 years","5+ years"]} />
      </div>
      <div style={{ display: "flex", justifyContent: "flex-end" }}><Button onClick={onNext}>Next: Choose Zone →</Button></div>
    </Card>
  );
}

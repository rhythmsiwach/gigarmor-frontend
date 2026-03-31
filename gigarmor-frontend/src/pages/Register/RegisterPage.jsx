import { useState } from "react";
import { zones } from "../../utils/constants";
import Step1Identity from "./components/Step1Identity";
import Step2Zone from "./components/Step2Zone";
import Step3Premium from "./components/Step3Premium";
import Step4KYC from "./components/Step4KYC";
import Step5Success from "./components/Step5Success";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [selectedZone, setSelectedZone] = useState(zones[1]);
  const [activating, setActivating] = useState(false);
  const [policyId] = useState(Math.floor(10000 + Math.random() * 90000));

  const activate = () => {
    setActivating(true);
    setTimeout(() => setStep(5), 1200);
  };

  return (
    <div className="content-shell" style={{ maxWidth: 760, margin: "0 auto" }}>
      <div style={{ marginBottom: "2rem" }}><div className="sec-label">Onboarding</div><div className="sec-title">Registration Process</div></div>
      {step === 1 && <Step1Identity onNext={() => setStep(2)} />}
      {step === 2 && <Step2Zone selectedZone={selectedZone} setSelectedZone={setSelectedZone} zones={zones} onBack={() => setStep(1)} onNext={() => setStep(3)} />}
      {step === 3 && <Step3Premium selectedZone={selectedZone} onBack={() => setStep(2)} onNext={() => setStep(4)} />}
      {step === 4 && <Step4KYC selectedZone={selectedZone} activating={activating} onBack={() => setStep(3)} onActivate={activate} />}
      {step === 5 && <Step5Success selectedZone={selectedZone} policyId={policyId} />}
    </div>
  );
}

import usePremium from "../../hooks/usePremium";
import PremiumCalculator from "./components/PremiumCalculator";
import FactorAdjustments from "./components/FactorAdjustments";
import RiskSliders from "./components/RiskSliders";

export default function PremiumPage() {
  const { vals, setVals, premium } = usePremium();

  return (
    <div className="content-shell">
      <div style={{ marginBottom: "1.5rem" }}><div className="sec-label">ML Engine</div><div className="sec-title">Dynamic Premium Calculation</div></div>
      <div className="split-2" style={{ gridTemplateColumns: "1fr 380px" }}>
        <div className="stack">
          <PremiumCalculator premium={premium} />
          <FactorAdjustments premium={premium} />
        </div>
        <RiskSliders vals={vals} setVals={setVals} premium={premium} />
      </div>
    </div>
  );
}

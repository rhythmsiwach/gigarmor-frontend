import Card from "../../components/common/Card";
import Alerts from "./components/Alerts";
import RiskGauge from "./components/RiskGauge";
import CoverageCard from "./components/CoverageCard";
import { workerAlerts } from "../../utils/constants";

export default function WorkerPage() {
  const metrics = [
    ["Weekly Premium","₹84","var(--amber)","Zone 4 · ML-calculated"],
    ["Payout MTD","₹620","var(--green)","3 auto-claims paid"],
    ["Days Protected","4","var(--blue)","Renews Mon, Apr 7"],
    ["Zone Risk","78","var(--red)","High · Rain + AQI"]
  ];

  return (
    <div>
      <Alerts alerts={workerAlerts} />
      <div className="split-2" style={{ gridTemplateColumns: "repeat(4,1fr)", marginBottom: "1rem" }}>
        {metrics.map(([label, value, color, sub]) => (
          <Card key={label} bodyClassName="content-shell">
            <div className="ga-label">{label}</div>
            <div style={{ fontFamily: "var(--fd)", fontSize: "1.9rem", color }}>{value}</div>
            <div style={{ fontSize: ".68rem", color: "var(--t2)" }}>{sub}</div>
          </Card>
        ))}
      </div>
      <div className="split-2">
        <RiskGauge />
        <CoverageCard />
      </div>
      <Card title="Recent Payouts">
        <table>
          <thead><tr><th>Date</th><th>Trigger</th><th>Amount</th><th>Time to Pay</th><th>Status</th></tr></thead>
          <tbody>
            {[
              ["30 Mar","🌧️ Rain 82mm · Zone 4","₹210","—","Processing"],
              ["22 Mar","🌡️ Heatwave 42°C","₹180","3m 44s","Paid"],
              ["15 Mar","🌫️ AQI 258","₹230","2m 58s","Paid"],
              ["02 Mar","🚦 Traffic Shutdown","₹140","4m 12s","Paid"]
            ].map((row) => (
              <tr key={row[0] + row[1]}>
                <td>{row[0]}</td><td>{row[1]}</td><td style={{ color: "var(--green)" }}>{row[2]}</td><td className="mono">{row[3]}</td><td><span className={`chip ${row[4] === "Paid" ? "chip-paid" : "chip-pend"}`}>{row[4]}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

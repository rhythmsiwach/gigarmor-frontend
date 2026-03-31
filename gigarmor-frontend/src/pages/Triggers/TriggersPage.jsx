import useTriggers from "../../hooks/useTriggers";
import { triggerSeeds } from "../../utils/constants";
import TriggerCard from "./components/TriggerCard";
import TriggerLog from "./components/TriggerLog";

const initialLogs = [
  { id: 1, c: "var(--red)", msg: "🌧️ Rainfall trigger FIRED — 82mm/hr Zone 4", t: "14:32:18 · 342 claims queued" },
  { id: 2, c: "var(--green)", msg: "✅ GPS verification complete — 338 valid", t: "14:32:41 · 4 flagged for review" },
  { id: 3, c: "var(--green)", msg: "🤖 Fraud scoring complete — 336 low-risk", t: "14:33:02 · 2 delayed" }
];

export default function TriggersPage() {
  const { logs, simulateTrigger } = useTriggers(initialLogs);

  return (
    <div className="content-shell">
      <div style={{ marginBottom: "1.5rem" }}><div className="sec-label">Automated API Triggers</div><div className="sec-title">5 Disruption Triggers</div></div>
      <div className="split-2" style={{ gridTemplateColumns: "1fr 340px" }}>
        <div className="stack">
          {triggerSeeds.map((trigger) => <TriggerCard key={trigger.name} trigger={trigger} onSimulate={simulateTrigger} />)}
        </div>
        <TriggerLog logs={logs} />
      </div>
    </div>
  );
}

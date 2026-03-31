import { useState } from "react";
import { getTimeStamp } from "../utils/dateUtils";

export default function useTriggers(initialLogs = []) {
  const [logs, setLogs] = useState(initialLogs);
  const [counter, setCounter] = useState(initialLogs.length + 1);

  const simulateTrigger = (name, value, unit) => {
    const ts = getTimeStamp();
    const nextEntries = [
      { id: counter, c: "var(--red)", msg: `⚡ ${name} trigger FIRED — ${value}${unit}`, t: `${ts} · Verified` },
      { id: counter + 1, c: "var(--amber)", msg: "🔍 GPS verification started", t: `${ts} · Processing` },
      { id: counter + 2, c: "var(--green)", msg: "✅ GPS confirmed — claim queued", t: `${ts} · Auto-approved` }
    ];
    nextEntries.forEach((entry, idx) => {
      setTimeout(() => setLogs((prev) => [entry, ...prev]), idx * 700);
    });
    setCounter((prev) => prev + 3);
  };

  return { logs, simulateTrigger };
}

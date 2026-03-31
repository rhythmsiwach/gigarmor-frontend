import { useMemo, useState } from "react";

export function calculatePremium(v) {
  const base = 58;
  const adjRain = v.rain > 50 ? Math.round((v.rain - 50) / 10) * 3 : 0;
  const adjAqi = v.aqi > 150 ? Math.round((v.aqi - 150) / 50) * 3 : 0;
  const adjHeat = v.heat > 40 ? (v.heat - 40) * 4 : 0;
  const adjTraffic = v.traffic * 2;
  const discHistory = -Math.min(v.history * 3, 15);
  const discTrust = v.trust > 80 ? -8 : v.trust > 60 ? -4 : 0;
  return Math.max(20, base + adjRain + adjAqi + adjHeat + adjTraffic + discHistory + discTrust);
}

export default function usePremium() {
  const [vals, setVals] = useState({ rain: 82, aqi: 218, heat: 36, trust: 87, history: 3, traffic: 1 });
  const premium = useMemo(() => calculatePremium(vals), [vals]);
  return { vals, setVals, premium };
}

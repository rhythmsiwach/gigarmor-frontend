export const PAGES = [
  { key: "home", label: "Overview", route: "/" },
  { key: "register", label: "Register", route: "/register" },
  { key: "policy", label: "My Policy", route: "/policy" },
  { key: "premium", label: "AI Premium", route: "/premium", badge: "ML" },
  { key: "triggers", label: "Triggers", route: "/triggers", count: "5" },
  { key: "claims", label: "Claims", route: "/claims", count: "2" },
  { key: "worker", label: "Dashboard", route: "/worker" },
  { key: "admin", label: "Admin", route: "/admin" }
];

export const zones = [
  { id: "z1", name: "Zone 1 – Indiranagar", premium: 42, risk: "LOW", score: 22, color: "var(--green)", meta: "Risk Score: 22 · ₹42/week · Low flooding history" },
  { id: "z4", name: "Zone 4 – Koramangala", premium: 84, risk: "HIGH", score: 78, color: "var(--red)", meta: "Risk Score: 78 · ₹84/week · High rain + AQI" },
  { id: "z7", name: "Zone 7 – Whitefield", premium: 58, risk: "MED", score: 54, color: "var(--amber)", meta: "Risk Score: 54 · ₹58/week · Moderate risk" },
  { id: "z9", name: "Zone 9 – Electronic City", premium: 62, risk: "MED", score: 48, color: "var(--amber)", meta: "Risk Score: 48 · ₹62/week · Traffic alerts" },
  { id: "z12", name: "Zone 12 – HSR Layout", premium: 45, risk: "LOW", score: 22, color: "var(--green)", meta: "Risk Score: 22 · ₹45/week · Clear conditions" },
  { id: "z2", name: "Zone 2 – Bellandur", premium: 76, risk: "HIGH", score: 72, color: "var(--red)", meta: "Risk Score: 72 · ₹76/week · Flooding risk" }
];

export const payoutRows = [
  ["30 Mar 2025","🌧️ Heavy Rain 82mm","Zone 4","₹210","Pending","CLM-8821"],
  ["22 Mar 2025","🌡️ Heatwave 42°C","Zone 4","₹180","Paid","CLM-8714"],
  ["15 Mar 2025","🌫️ AQI 258","Zone 4","₹230","Paid","CLM-8603"],
  ["10 Mar 2025","🌧️ Rain + AQI combo","Zone 12","₹140","Paid","CLM-8502"],
  ["02 Mar 2025","🚦 Traffic Shutdown","Zone 4","₹90","Paid","CLM-8441"]
];

export const workerAlerts = [
  ["danger","🌧️","Rainfall trigger FIRED — Zone 4","14:32 · ₹210 payout processing · Expected in ~2 min"],
  ["warn","🌫️","AQI 218 watching threshold","12:00 · 1.2hr above 200 · needs 3hr to trigger"]
];

export const triggerSeeds = [
  {
    status: "firing", icon: "🌧️", name: "Rainfall Trigger", api: "API: OpenWeatherMap · Verified · Multi-source",
    chipClass: "chip-flag", chipLabel: "🔴 FIRING", time: "14:32 today",
    metrics: [["Current","82mm/hr","var(--red)"],["Threshold","50mm/hr",""],["Duration","2.4hr",""],["Zone 4","Active","var(--red)"]],
    fillW: "54%", fillC: "var(--red)", threshPct: "33.3%", threshLabel: "Threshold 50mm",
    bars: [8,12,6,35,48,80,100,90,70,10,5,5], footer: "Sources: OpenWeather + IMD + Rain sensor",
    simArgs: ["Rain","82","mm/hr"], extra: "342 workers in Zone 4 · ₹71,820 processing"
  },
  {
    status: "watching", icon: "🌫️", name: "AQI / Pollution Trigger", api: "API: CPCB AQI Feed · IQAir API · Dual-verified",
    chipClass: "chip-pend", chipLabel: "⚠ WATCHING", time: "AQI 218 · threshold 200",
    metrics: [["AQI Now","218","var(--amber)"],["Threshold","200",""],["Duration","1.2hr",""],["Level","Unhealthy","var(--amber)"]],
    fillW: "43.6%", fillC: "var(--amber)", threshPct: "40%", threshLabel: "Threshold 200",
    footer: "Requires 3hr sustained + GPS confirmation", simArgs: ["AQI spike","218","AQI"]
  },
  {
    status: "normal", icon: "🌡️", name: "Heatwave Trigger", api: "API: IMD Weather API · AccuWeather",
    chipClass: "chip-proc", chipLabel: "MONITORING", time: "36°C · threshold 42°C",
    metrics: [["Temp Now","36°C",""],["Threshold","42°C",""],["Forecast","39°C","var(--amber)"],["Status","Safe","var(--green)"]],
    fillW: "60%", fillC: "var(--blue)", threshPct: "77%", threshLabel: "42°C",
    footer: "Fires at 42°C sustained for 2hrs", simArgs: ["Heatwave","42","°C"]
  },
  {
    status: "watching", icon: "🚦", name: "Traffic Shutdown Trigger", api: "API: Google Maps Traffic · BBMP Road Alerts",
    chipClass: "chip-pend", chipLabel: "⚠ WATCHING", time: "Partial shutdown Zone 2",
    metrics: [["Blocked Roads","3","var(--amber)"],["Zone Coverage","62%",""],["Duration Est.","4hr",""],["Trigger At","80%",""]],
    footer: "Fires when >80% zone roads blocked", simArgs: ["Traffic shutdown","80","% blocked"]
  },
  {
    status: "normal", icon: "🚨", name: "Curfew / Sec 144 Trigger", api: "API: Govt. Alert Feed · Police API · PIB RSS",
    chipClass: "chip-paid", chipLabel: "CLEAR", time: "No active orders",
    metrics: [["Active Orders","None","var(--green)"],["Last Event","18 Mar",""],["Affected","0 zones",""],["Last Payout","₹280",""]],
    footer: "Fires immediately on verified govt. alert", simArgs: ["Curfew (Sec 144)","1","order issued"]
  }
];

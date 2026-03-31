import Card from "../../../components/common/Card";

export default function FraudTable() {
  const rows = [
    ["GIG-2024-01122","Zone 4","₹210","GPS mismatch · Zone boundary","64 — HIGH","Review"],
    ["GIG-2024-03341","Zone 2","₹180","Cluster spike · 12 claims/4min","81 — CRITICAL","Review"],
    ["GIG-2024-07812","Zone 7","₹240","Speed anomaly · 3rd occurrence","52 — MED","Pending"]
  ];

  return (
    <Card title="⚠ Flagged Claims — Fraud Review">
      <table>
        <thead><tr><th>Rider ID</th><th>Zone</th><th>Amount</th><th>Flag Reason</th><th>Fraud Score</th><th>Action</th></tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              <td className="mono">{row[0]}</td><td>{row[1]}</td><td style={{ color: "var(--amber)" }}>{row[2]}</td><td style={{ color: "var(--red)", fontSize: ".75rem" }}>{row[3]}</td><td className="mono">{row[4]}</td><td><span className={`chip ${row[5] === "Pending" ? "chip-pend" : "chip-flag"}`}>{row[5]}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

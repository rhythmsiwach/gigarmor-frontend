import Table from "../../../components/common/Table";

export default function PayoutTable({ rows }) {
  const columns = ["Date","Trigger","Zone","Amount","Method","Status","Claim ID"];
  return (
    <Table
      columns={columns}
      rows={rows}
      renderRow={(row) => (
        <tr key={row[5] + row[0]}>
          <td>{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td>
          <td style={{ color: "var(--green)", fontWeight: 600 }}>{row[3]}</td>
          <td className="mono">UPI</td>
          <td><span className={`chip ${row[4] === "Paid" ? "chip-paid" : "chip-pend"}`}>{row[4]}</span></td>
          <td className="mono">{row[5]}</td>
        </tr>
      )}
    />
  );
}

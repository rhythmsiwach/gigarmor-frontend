export default function Table({ columns = [], rows = [], renderRow }) {
  return (
    <table>
      <thead>
        <tr>{columns.map((col) => <th key={col}>{col}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map((row, idx) => renderRow(row, idx))}
      </tbody>
    </table>
  );
}

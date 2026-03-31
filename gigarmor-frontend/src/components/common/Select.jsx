export default function Select({ label, options = [], className = "", ...props }) {
  return (
    <div className="form-group">
      {label && <label className="ga-label">{label}</label>}
      <select className={`ga-select ${className}`.trim()} {...props}>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </div>
  );
}

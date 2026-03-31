export default function Input({ label, className = "", ...props }) {
  return (
    <div className="form-group">
      {label && <label className="ga-label">{label}</label>}
      <input className={`ga-input ${className}`.trim()} {...props} />
    </div>
  );
}

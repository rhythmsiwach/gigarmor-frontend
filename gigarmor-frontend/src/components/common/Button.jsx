export default function Button({ children, variant = "primary", className = "", ...props }) {
  const map = {
    primary: "btn btn-a",
    ghost: "btn btn-o",
    success: "btn btn-g",
    danger: "btn btn-r"
  };
  return <button className={`${map[variant] || map.primary} ${className}`.trim()} {...props}>{children}</button>;
}

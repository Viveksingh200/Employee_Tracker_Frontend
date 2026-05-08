export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}) {
  const styles = {
    primary: "bg-black text-white hover:opacity-90",
    secondary: "bg-white border hover:bg-gray-50",
    ghost: "bg-transparent hover:bg-gray-100",
    danger: "bg-red-600 text-white hover:opacity-90",
  };

  return (
    <button
      {...props}
      className={`px-4 py-2 rounded-xl text-sm font-medium transition disabled:opacity-50 disabled:cursor-not-allowed ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
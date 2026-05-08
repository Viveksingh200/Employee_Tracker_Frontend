export default function PriorityBadge({ type }) {
  const styles = {
    critical: "bg-red-100 text-red-600",
    high: "bg-red-100 text-red-600",
    medium: "bg-amber-100 text-amber-700",
    low: "bg-gray-100 text-gray-600",
    normal: "bg-gray-100 text-gray-600",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${styles[type] || styles.normal}`}
    >
      {type}
    </span>
  );
}
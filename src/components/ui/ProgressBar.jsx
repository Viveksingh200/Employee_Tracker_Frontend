export default function ProgressBar({ value = 0 }) {
  return (
    <div>
      <div className="flex justify-between text-xs text-gray-500 mb-1">
        <span>Testing Progress</span>
        <span>{value}%</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
        <div className="h-full bg-black" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
export default function WorklogHeader() {
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">

      <div>
        <h1 className="text-2xl font-bold text-gray-900 tracking-tight">
          Daily Work Logs
        </h1>
        <p className="text-sm text-gray-500 mt-1 font-medium">
          Track team activity, hours spent, and daily progress seamlessly
        </p>
      </div>

    </div>
  );
}
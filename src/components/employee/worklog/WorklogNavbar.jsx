export default function WorklogNavbar() {
  return (
    <div className="flex justify-between items-center mb-4">

      <div></div>

      <div className="flex items-center gap-3">

        <div className="text-right">
          <p className="font-semibold text-sm">Sarah Jenkins</p>
          <p className="text-xs text-gray-500">Project Manager</p>
        </div>

        <img
          src="https://i.pravatar.cc/40"
          alt="profile"
          className="w-9 h-9 rounded-full"
        />

      </div>

    </div>
  );
}
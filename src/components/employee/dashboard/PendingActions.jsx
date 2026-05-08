// worklog pending
// deadline near
// rejected work
// bug fix

export default function PendingActions() {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm">
      <h2 className="text-lg font-semibold mb-4">Pending Actions</h2>

      <div className="bg-gray-100 p-3 rounded-lg">
        <p className="font-medium">Submit Worklog</p>
        <p className="text-sm text-gray-500">
          You have 4 hours pending for yesterday's log.
        </p>
      </div>
    </div>
  );
}
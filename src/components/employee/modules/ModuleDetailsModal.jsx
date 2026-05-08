"use client";

import ScreenshotUploader from "./ScreenshotUploader";

export default function ModuleDetailsModal({
  module,
  onClose,
  onSubmit,
}) {
  if (!module) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white w-[600px] rounded-xl p-6 shadow-lg relative">

        <h2 className="text-xl font-semibold mb-4">
          {module.title}
        </h2>

        <div className="space-y-2 text-sm text-gray-700 mb-4">
          <p><strong>Project:</strong> {module.project}</p>
          <p><strong>Manager:</strong> {module.manager}</p>
          <p><strong>Deadline:</strong> {module.deadline}</p>
        </div>

        <ScreenshotUploader />

        <div className="flex justify-end gap-4 mt-6">

          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>

          {module.actionState !== "Completed" && (
            <button
              onClick={() => {
                onSubmit(module.id);
                onClose();
              }}
              className="px-4 py-2 bg-green-500 text-white rounded-lg"
            >
              Submit to PM
            </button>
          )}

        </div>

      </div>
    </div>
  );
}
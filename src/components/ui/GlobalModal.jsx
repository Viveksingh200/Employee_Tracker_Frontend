"use client";

import { useSelector, useDispatch } from "react-redux";
import { closeModal } from "@/store/slices/modalSlice";

export default function GlobalModal() {
  const dispatch = useDispatch();
  const { isOpen, title, message, onConfirm } = useSelector(
    (state) => state.modal
  );

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (onConfirm) onConfirm();
    dispatch(closeModal());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl p-6 w-[90%] max-w-md shadow-lg">
        
        <h2 className="text-lg font-semibold text-gray-800">
          {title}
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          {message}
        </p>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={() => dispatch(closeModal())}
            className="px-4 py-2 text-sm bg-gray-100 rounded-lg"
          >
            Cancel
          </button>

          <button
            onClick={handleConfirm}
            className="px-4 py-2 text-sm bg-red-500 text-white rounded-lg"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
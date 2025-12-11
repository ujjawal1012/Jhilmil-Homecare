import { FiAlertTriangle } from "react-icons/fi";
import Button from "./Button";

export default function ConfirmDialog({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  confirmText = "Confirm",
  cancelText = "Cancel",
  variant = "danger"
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center transition visible opacity-100"
    >
      {/* 🔥 Background Blur Layer */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Dialog Box */}
      <div className="relative bg-white rounded-lg shadow-xl max-w-md w-full mx-4 z-10 animate-fadeIn">
        <div className="p-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
              <FiAlertTriangle className="w-6 h-6 text-red-600" />
            </div>

            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          </div>

          <p className="text-gray-600 mb-6 ml-1">{message}</p>

          <div className="flex gap-3 justify-end">
            <Button
              variant="secondary"
              onClick={onClose}
              className="cursor-pointer"
            >
              {cancelText}
            </Button>

            <Button
              variant={variant}
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="cursor-pointer"
            >
              {confirmText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

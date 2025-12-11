import { useEffect } from "react";
import { FaCheckCircle, FaTimes } from "react-icons/fa";

export default function Toast({ message, isVisible, onClose, type = "success" }) {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000); // Auto close after 5 seconds

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  const bgColor = type === "success" ? "bg-green-500" : "bg-red-500";

  return (
    <div className="fixed top-20 right-4 z-50 animate-slide-in-right">
      <div className={`${bgColor} text-white px-6 py-4 rounded-lg shadow-lg flex item-center gap-3 min-w-[300px] max-w-md`}>
        <FaCheckCircle className="w-5 h-5" />
        <div className="flex-1">
          <p className="font-medium">{message}</p>
        </div>
        <button
          onClick={onClose}
          className="text-white hover:text-gray-200 transition-colors mb-auto"
        >
          <FaTimes className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}


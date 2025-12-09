import React from "react";

interface AlertProps {
  type: "success" | "error";
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  const bgColor = type === "success" ? "bg-green-100" : "bg-red-100";
  const textColor = type === "success" ? "text-green-700" : "text-red-700";

  return (
    <div
      className={`${bgColor} ${textColor} p-4 rounded-md mb-4 flex justify-between items-center`}
    >
      <span>{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="font-bold ml-4 text-xl leading-none"
        >
          ×
        </button>
      )}
    </div>
  );
};

export default Alert;

import React from "react";

interface ButtonProps {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary";
  icon?: "left" | "right" | null;
  loading?: boolean; 
  disabled?: boolean; 
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  type = "button",
  variant = "primary",
  icon = null,
  loading = false,
  disabled = false,
}) => {
  const baseClasses =
    "w-[240px] h-[56px] rounded-lg font-medium transition-colors flex items-center justify-center gap-2";

  const variantClasses =
    variant === "primary"
      ? "bg-[#389EBF] text-white hover:bg-[#002183] hover:text-white"
      : "bg-white text-[#389EBF] border border-[#389EBF] hover:bg-gray-100";

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${loading || disabled ? "opacity-60 cursor-not-allowed" : ""}`}
      disabled={loading || disabled} 
    >
      {loading && (
        <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5" />
      )}
      {icon === "left" && <span className="text-lg">←</span>}
      {label}
      {icon === "right" && <span className="text-lg">→</span>}
    </button>
  );
};

export default Button;

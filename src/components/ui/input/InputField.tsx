import React from "react";

interface InputFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  type = "text",
  placeholder,
  required,
  name,
  value,
  onChange,
  error,
}) => {
  return (
    <div className="flex flex-col space-y-2 w-full">
      <label className="text-sm font-medium text-gray-700 text-left">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        name={name}
        value={value}
        onChange={onChange}
        className={`w-full text-base border rounded-md px-4 py-3 text-gray-700 
          focus:ring-2 focus:ring-[#389EBF]/30 focus:outline-none transition-colors
          ${error ? "border-red-500" : "border-gray-300"}`}
      />
      {error && <span className="text-red-500 text-sm mt-1 text-left">{error}</span>}
    </div>
  );
};

export default InputField;
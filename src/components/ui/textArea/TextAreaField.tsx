import React from "react";

interface TextAreaFieldProps {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder?: string;
  required?: boolean;
  rows?: number;
}

const TextAreaField: React.FC<TextAreaFieldProps> = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  required,
  rows = 4,
}) => {
  return (
    <div className="flex flex-col col-span-2 text-left">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        required={required}
        className="w-full border rounded-lg p-3 shadow-sm outline-none 
                   focus:ring-2 focus:ring-[#389EBF] focus:border-[#389EBF] 
                   transition-colors"
      />
    </div>
  );
};

export default TextAreaField;

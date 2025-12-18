import React from 'react';
import { AlertCircle } from 'lucide-react';

const InputField = ({
  icon: Icon,
  label,
  name,
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  required = false,
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700 ml-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Icon
            size={20}
            className={`transition-colors duration-200 ${
              error ? 'text-red-500' : 'text-gray-400 group-focus-within:text-orange-500'
            }`}
          />
        </div>
        <input
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`w-full pl-12 pr-4 py-3 border rounded-lg transition-all duration-200 focus:outline-none font-medium
            ${
              error
                ? 'border-red-300 bg-red-50 focus:ring-2 focus:ring-red-200'
                : 'border-gray-300 bg-gray-50 hover:bg-white focus:bg-white focus:ring-2 focus:ring-orange-200 focus:border-orange-500'
            }
          `}
          aria-invalid={!!error}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      </div>
      {error && (
        <div
          id={`${name}-error`}
          className="flex items-center gap-2 text-red-600 text-sm animate-slideDown"
        >
          <AlertCircle size={16} className="flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default InputField;

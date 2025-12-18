import React from 'react';
import { Loader } from 'lucide-react';

const FormButton = ({ isLoading, disabled, text, loadingText }) => {
  return (
    <button
      type="submit"
      disabled={disabled || isLoading}
      className={`w-full py-3 px-4 rounded-lg font-bold text-white text-lg transition-all duration-200 flex items-center justify-center gap-2 group
        ${
          disabled || isLoading
            ? 'bg-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 hover:shadow-lg hover:shadow-orange-200 active:scale-95'
        }
      `}
    >
      {isLoading ? (
        <>
          <Loader size={20} className="animate-spin" />
          <span>{loadingText}</span>
        </>
      ) : (
        <>
          <span>{text}</span>
          <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
        </>
      )}
    </button>
  );
};

export default FormButton;

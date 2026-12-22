
import React, { useId } from 'react';

function Input({
  label,
  type = 'text',
  className = '',
  ref,
  ...props
}) {
  const id = useId();

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="inline-block mb-2 pl-1 text-sm font-medium text-gray-200"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        type={type}
        ref={ref}
        {...props}
        className={`
          w-full px-4 py-3
          rounded-lg
          bg-[#090a0c]
          text-white
          placeholder:text-gray-500
          border border-gray-700
          outline-none
          focus:border-teal-500
          focus:ring-2 focus:ring-teal-500/20
          transition-all duration-200
          disabled:opacity-50
          disabled:cursor-not-allowed
          ${className}
        `}
      />
    </div>
  );
}

export default Input;

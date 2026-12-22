
import React, { useId } from 'react';

function Select({
    options = [],
    label,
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

            <select
                {...props}
                id={id}
                ref={ref}
                className={`
                    w-full px-4 py-3
                    rounded-lg
                    bg-[#090a0c]
                    text-white
                    border border-gray-700
                    outline-none
                    focus:border-teal-500
                    focus:ring-2 focus:ring-teal-500/20
                    transition-all duration-200
                    cursor-pointer
                    disabled:opacity-50
                    disabled:cursor-not-allowed
                    ${className}
                `}
            >
                {options?.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                ))}
            </select>

        </div>
    );
}

export default Select;

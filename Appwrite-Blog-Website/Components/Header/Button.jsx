export default function Button({
    children,
    type = "button",
    bgColor = "bg-[#090a0c]",
    textColor = "text-white",
    className = "",
    ...props
}) {
    return (
        <button
            type={type}
            className={`
                px-5 py-2.5
                rounded-lg
                ${bgColor}
                ${textColor}
                text-sm font-medium
                hover:bg-teal-600
                hover:text-white
                transition-all duration-300
                cursor-pointer
                disabled:opacity-50
                disabled:cursor-not-allowed
                ${className}
            `}
            {...props}
        >
            {children}
        </button>
    );
}

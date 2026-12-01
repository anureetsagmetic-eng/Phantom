import { Link } from "react-router-dom";

/**
 * Reusable CTA button/link supporting primary, light (for dark backgrounds),
 * and circular ("GET STARTED") visual variants.
 * Renders a React Router <Link> when `to` is provided, <button> when `type` is provided,
 * or an anchor <a> otherwise.
 */
function Button({
    children,
    to,
    href = "#",
    variant = "primary",
    className = "",
    type,
    onClick,
    ...props
}) {
    const variantClasses = {
        primary:
            "inline-block text-[13px] sm:text-[14px] font-bold leading-[18.07px] uppercase text-center text-[#F4EBD0] bg-[#D6AD60] py-[14px] px-[24px] sm:py-[15px] sm:px-[27px] rounded-[200px] transition-all duration-300 ease-in hover:bg-[#132620] hover:text-white cursor-pointer",
        light:
            "inline-block text-[13px] sm:text-[14px] font-bold leading-[18.07px] uppercase text-center text-[#F4EBD0] bg-[#D6AD60] py-[14px] px-[28px] sm:py-[15px] sm:px-[32px] rounded-[200px] transition-all duration-300 ease-in hover:bg-[#F4EBD0] hover:text-[#132620] cursor-pointer",
        circle:
            "inline-flex items-center justify-center w-[135px] h-[135px] sm:w-[155px] sm:h-[155px] lg:w-[175px] lg:h-[175px] rounded-full bg-[#D6AD60] text-[#F4EBD0] text-[13px] sm:text-[14px] font-bold uppercase tracking-wider text-center transition-all duration-300 ease-in hover:bg-[#132620] hover:text-white hover:scale-105 cursor-pointer",
    };

    const resolvedClassName = `${variantClasses[variant] || variantClasses.primary} ${className}`.trim();

    if (type) {
        return (
            <button
                type={type}
                onClick={onClick}
                className={resolvedClassName}
                {...props}
            >
                {children}
            </button>
        );
    }

    if (to) {
        return (
            <Link to={to} onClick={onClick} className={resolvedClassName} {...props}>
                {children}
            </Link>
        );
    }

    if (!href) {
        return (
            <button
                type="button"
                onClick={onClick}
                className={resolvedClassName}
                {...props}
            >
                {children}
            </button>
        );
    }

    return (
        <a href={href} onClick={onClick} className={resolvedClassName} {...props}>
            {children}
        </a>
    );
}

export default Button;

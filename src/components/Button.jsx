function Button({ children, href = "#" }) {
    return (
        <a href={href} className="primary-btn">
            {children}
        </a>
    );
}

export default Button;
import { Link } from "react-router-dom";

/**
 * Reusable footer link column supporting React Router links, standard anchors,
 * and optional leading icons per link.
 */
function FooterLinkColumn({ title, links = [] }) {
    const linkClass =
        "inline-flex items-center gap-2.5 text-[14px] text-[#12261C]/80 transition-colors duration-200 hover:text-[#D6AD60]";

    return (
        <div>
            <h6 className="mb-4 text-[16px] font-semibold text-[#12261C]">
                {title}
            </h6>
            <ul className="space-y-3">
                {links.map((link) => {
                    const content = (
                        <>
                            {link.icon && (
                                <span className="flex h-5 w-5 items-center justify-center text-[#12261C]">
                                    {link.icon}
                                </span>
                            )}
                            <span>{link.label}</span>
                        </>
                    );

                    return (
                        <li key={link.label}>
                            {link.to ? (
                                <Link to={link.to} className={linkClass}>
                                    {content}
                                </Link>
                            ) : (
                                <a href={link.href || "#"} className={linkClass}>
                                    {content}
                                </a>
                            )}
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}

export default FooterLinkColumn;

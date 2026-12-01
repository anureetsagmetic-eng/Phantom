/**
 * Reusable section header matching Phantom Travel's Nohemi headings,
 * gold accents, and Basis Grotesque body typography.
 */
function SectionHeader({
    eyebrow,
    title,
    accentTitle,
    paragraphs = [],
    align = "left",
    dark = false,
    className = "",
}) {
    const isCenter = align === "center";
    const paragraphList = Array.isArray(paragraphs) ? paragraphs : [paragraphs];

    return (
        <div
            className={`${isCenter ? "mx-auto max-w-[740px] text-center" : "max-w-[680px]"} ${className}`}
        >
            {eyebrow && (
                <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.24em] text-[#D6AD60] sm:text-[13px]">
                    {eyebrow}
                </p>
            )}

            <h2
                className={`text-[34px] font-semibold leading-[1.12] sm:text-[44px] md:text-[52px] lg:text-[64px] ${
                    dark ? "text-white" : "text-[#12261C]"
                }`}
            >
                {title}
                {accentTitle && (
                    <>
                        {" "}
                        <span className="block text-[#D6AD60] sm:inline">
                            {accentTitle}
                        </span>
                    </>
                )}
            </h2>

            {paragraphList.length > 0 && (
                <div
                    className={`mt-5 space-y-4 text-[15px] leading-[1.6] sm:text-[17px] lg:text-[19px] ${
                        dark ? "text-white/80" : "text-[#12261C]/80"
                    }`}
                >
                    {paragraphList.map((text, index) => (
                        <p key={index}>{text}</p>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SectionHeader;

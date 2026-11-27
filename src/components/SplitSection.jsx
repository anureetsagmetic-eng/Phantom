/**
 * Reusable 50/50 full-width split layout for pairing rich content with full-bleed imagery.
 */
function SplitSection({
    id,
    mediaSrc,
    mediaAlt = "",
    mediaPosition = "right",
    contentClassName = "",
    mediaClassName = "",
    className = "",
    children,
}) {
    const isMediaLeft = mediaPosition === "left";

    return (
        <section id={id} className={`w-full overflow-hidden ${className}`}>
            <div className="mx-auto grid max-w-[1920px] grid-cols-1 lg:grid-cols-2">
                <div
                    className={`flex items-center ${isMediaLeft ? "lg:order-2" : "lg:order-1"} ${contentClassName}`}
                >
                    {children}
                </div>

                <div
                    className={`relative min-h-[280px] sm:min-h-[380px] md:min-h-[440px] lg:min-h-[640px] xl:min-h-[680px] ${
                        isMediaLeft ? "lg:order-1" : "lg:order-2"
                    } ${mediaClassName}`}
                >
                    <img
                        src={mediaSrc}
                        alt={mediaAlt}
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>
        </section>
    );
}

export default SplitSection;

import Button from "./Button";
import downArrow from "../assets/images/Arrow.png";
import lxryBg from "../assets/images/lxry.png";

/**
 * Reusable subpage hero banner matching the home Hero's typography,
 * dark overlay, horizontal hairline indent, and optional scroll indicator.
 */
function PageHero({
    eyebrow,
    title,
    accentTitle,
    paragraphs = [],
    backgroundImage,
    ctaLabel,
    ctaHref,
    ctaTo,
    scrollTargetId,
}) {
    const paragraphList = Array.isArray(paragraphs) ? paragraphs : [paragraphs];

    return (
        <section
            className="relative flex min-h-[64dvh] items-center overflow-hidden bg-[#132620] bg-cover bg-center bg-no-repeat sm:min-h-[68dvh] lg:min-h-[72dvh] lg:bg-fixed"
            style={{
                backgroundImage: `url(${backgroundImage || lxryBg})`,
            }}
        >
            <div
                className="absolute inset-0 bg-[#132620]/65"
                aria-hidden="true"
            />
            <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#132620]/85 via-[#132620]/60 to-black/35"
                aria-hidden="true"
            />

            <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                <div className="max-w-[780px]">
                    {eyebrow && (
                        <p
                            data-aos="fade-up"
                            data-aos-duration="700"
                            className="mb-4 text-[12px] font-bold uppercase tracking-[0.26em] text-[#D6AD60] sm:text-[13px]"
                        >
                            {eyebrow}
                        </p>
                    )}

                    <h1
                        data-aos="fade-up"
                        data-aos-duration="950"
                        className="text-[38px] font-medium leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[76px]"
                    >
                        {title}
                        {accentTitle && (
                            <>
                                {" "}
                                <span className="text-[#D6AD60]">{accentTitle}</span>
                            </>
                        )}
                    </h1>

                    {(paragraphList.length > 0 || ctaLabel) && (
                        <div
                            data-aos="fade-up"
                            data-aos-duration="1100"
                            data-aos-delay="140"
                            className="mt-6 sm:mt-8 md:pl-[88px] lg:pl-[102px]"
                        >
                            <div className="space-y-4">
                                {paragraphList.map((text, index) => (
                                    <p
                                        key={index}
                                        className={`max-w-[680px] text-[15px] leading-[1.55] text-white/90 sm:text-lg lg:text-xl ${
                                            index === 0
                                                ? "relative md:before:absolute md:before:-left-[64px] lg:before:-left-[74px] md:before:top-3.5 md:before:h-px md:before:w-12 lg:before:w-14 md:before:bg-white/70 md:before:content-['']"
                                                : ""
                                        }`}
                                    >
                                        {text}
                                    </p>
                                ))}
                            </div>

                            {ctaLabel && (
                                <div className="mt-7 sm:mt-8">
                                    <Button
                                        to={ctaTo}
                                        href={ctaHref}
                                        className="inline-flex h-[48px] w-full max-w-[275px] items-center justify-center sm:h-[52px]"
                                    >
                                        {ctaLabel}
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* {scrollTargetId && (
                <a
                    href={`#${scrollTargetId}`}
                    className="group absolute bottom-8 right-5 z-10 hidden flex-col items-center gap-3 text-white/90 transition-all duration-300 hover:text-[#D6AD60] md:flex lg:bottom-10 lg:right-6"
                >
                    <span
                        aria-hidden="true"
                        className="animate-scroll-float transition-transform duration-300 group-hover:translate-y-1"
                    >
                        <img src={downArrow} alt="arrow-down" />
                    </span>
                    <span className="text-[13px] uppercase tracking-[0.2em] [writing-mode:vertical-rl] lg:text-[14px]">
                        Scroll down
                    </span>
                </a>
            )} */}
        </section>
    );
}

export default PageHero;

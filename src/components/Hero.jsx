import Button from "./Button";
import banner from "../assets/images/banner_bg.png";
import downArrow from "../assets/images/Arrow.png";

function Hero() {
    return (
        <section
            id="home"
            className="banner_sec relative flex min-h-[unset] items-center bg-cover bg-center bg-no-repeat sm:min-h-[78dvh] lg:min-h-[82dvh] lg:bg-fixed"
            style={{ backgroundImage: `url(${banner})` }}
        >
            {/* Light dark overlay */}
            <div className="absolute inset-0 bg-black/35" aria-hidden="true"></div>

            <div className="banner-cont relative z-10 mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
                <div className="banner_content">
                    <h1
                        data-aos="fade-up"
                        data-aos-duration="1000"
                        className="max-w-[560px] text-[38px] font-medium leading-[1.06] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[80px]"
                    >
                        Embrace the unexpected
                    </h1>

                    <div
                        data-aos="fade-up"
                        data-aos-duration="1100"
                        data-aos-delay="150"
                        className="bnnr_txt mt-4 sm:mt-8 md:pl-[88px] lg:pl-[102px]"
                    >
                        <p className="relative max-w-[780px] text-[15px] leading-[1.55] text-white sm:text-lg lg:text-xl md:before:absolute md:before:-left-[64px] lg:before:-left-[74px] md:before:top-3.5 md:before:h-px md:before:w-12 lg:before:w-14 md:before:bg-white/70 md:before:content-['']">
                            Phantom Travel is a boutique travel company specialising in unique and
                            unforgettable experiences for those looking for the balance between
                            business and pleasure. But here’s the catch… the destination is top
                            secret!
                        </p>

                        <div className="bnnr_btn mt-7 sm:mt-8">
                            <Button
                                href="#how-we-work"
                                className="inline-flex h-[48px] w-full max-w-[275px] items-center justify-center sm:h-[52px]"
                            >
                                Start your journey
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll down indicator */}
            <a
                href="#experiences"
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
        </section>
    );
}

export default Hero;

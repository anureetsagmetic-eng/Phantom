import Button from "./Button";
import banner from "../assets/images/banner_bg.png";
import downArrow from "../assets/images/Arrow.png";
function Hero() {
    return (
        <>
            <section
                className="banner_sec relative flex min-h-[80dvh] items-center bg-cover bg-center bg-no-repeat md:bg-fixed"
                style={{ backgroundImage: `url(${banner})` }}
            >
                {/* Light dark overlay */}
                <div className="absolute inset-0 bg-black/30" aria-hidden="true"></div>

                <div className="banner-cont relative z-10 mx-auto w-full max-w-[1440px] py-24 px-3">
                    <div className="banner_content">
                        <h1 className="max-w-[560px] text-5xl font-medium leading-[1.05] tracking-tight text-white md:text-7xl lg:text-[80px]">
                            Embrace the unexpected
                        </h1>

                        <div className="bnnr_txt mt-8 md:pl-[102px]">
                            <p className="relative max-w-[820px] text-base leading-[1.45] text-white md:text-xl md:before:absolute md:before:-left-[74px] md:before:top-3.5 md:before:h-px md:before:w-14 md:before:bg-white/70 md:before:content-['']">
                                Phantom Travel is a boutique travel company specialising in unique and
                                unforgettable experiences for those looking for the balance between
                                business and pleasure. But here’s the catch… the destination is top
                                secret!
                            </p>

                            <div className="bnnr_btn mt-8">
                                <Button className="flex h-[52px] w-[275px] items-center justify-center rounded-full bg-[#D4A857] text-[15px] font-medium uppercase tracking-wide text-white transition hover:opacity-90">
                                    Start your journey
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Scroll down indicator */}
                <a
                    href="#next"
                    className="absolute bottom-10 right-6 z-10 hidden flex-col items-center gap-3 text-white md:flex"
                >
                    <span aria-hidden="true"><img src={downArrow} alt="arrow-down" /> </span>
                    <span className="text-[14px] uppercase tracking-[0.2em] [writing-mode:vertical-rl]">
                        Scroll down
                    </span>
                </a>
            </section>
        </>
    )
}
export default Hero;
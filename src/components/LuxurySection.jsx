import Button from "./Button";
import SplitSection from "./SplitSection";
import lxryBg from "../assets/images/lxry.png";
import lxryJet from "../assets/images/lxry2.png";
import lightLogo from "../assets/images/lyt-logo.png";

/**
 * Split luxury agency introduction section with dark green watermarked panel and jet imagery.
 */
function LuxurySection() {
    return (
        <SplitSection
            id="luxury"
            mediaSrc={lxryJet}
            mediaAlt="Private jet at sunset"
            mediaPosition="right"
            contentClassName="bg-[#132620] bg-cover bg-center bg-no-repeat"
        >
            <div
                className="flex h-full w-full items-center bg-cover bg-center bg-no-repeat px-4 py-14 sm:px-8 sm:py-16 md:px-12 lg:px-14 lg:py-[120px] xl:px-20 xl:py-[130px]"
                style={{ backgroundImage: `url(${lxryBg})` }}
            >
                <div className="mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-6 xl:mr-10">
                    <div className="mb-6 sm:mb-8">
                        <img
                            src={lightLogo}
                            alt="Phantom Travel"
                            className="h-auto w-[160px] sm:w-[190px] md:w-[220px]"
                        />
                    </div>

                    <h2
                        data-aos="fade-up"
                        data-aos-duration="700"
                        className="text-3xl font-medium leading-[1.1] text-white sm:text-4xl md:text-[50px] lg:text-[56px] xl:text-[62px]"
                    >
                        Phantom Travel is a luxury
                    </h2>

                    <div
                        data-aos="fade-up"
                        data-aos-duration="900"
                        data-aos-delay="120"
                        className="mt-5 space-y-4 text-[15px] leading-[1.6] text-white/85 sm:mt-6 sm:space-y-5 sm:text-[16px] lg:text-[17px]"
                    >
                        <p>
                            Surprise travel agency designed for entrepreneurs and
                            solopreneurs seeking productivity and inspiration in
                            stunning, handpicked destinations.
                        </p>
                        <p>
                            Each journey balances the thrill of discovery with
                            work-friendly amenities, offering an environment where
                            relaxation and productivity coexist seamlessly. We
                            handle every detail, so you can focus on recharging,
                            creating, and achieving in a destination curated just
                            for you.
                        </p>
                    </div>

                    <div className="mt-8 sm:mt-9">
                        <Button variant="light" href="#how-we-work">
                            Start Now
                        </Button>
                    </div>
                </div>
            </div>
        </SplitSection>
    );
}

export default LuxurySection;

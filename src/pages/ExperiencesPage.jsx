import Button from "../components/Button";
import NumberedPillarCard from "../components/NumberedPillarCard";
import PageHero from "../components/PageHero";
import RechargeSection from "../components/RechargeSection";
import SplitSection from "../components/SplitSection";
import {
    EXPERIENCE_PILLARS,
    EXPERIENCES_HERO,
    EXPERIENCES_INTRO,
    JOURNEY_YOUR_WAY,
} from "../data/experiencesData";
import experienceHeroImg from "../assets/images/experience.png";
import lxryBg from "../assets/images/lxry.png";
import lxryJet from "../assets/images/lxry2.png";

function ExperiencesPage() {
    return (
        <>
            <PageHero
                eyebrow={EXPERIENCES_HERO.eyebrow}
                title={EXPERIENCES_HERO.title}
                accentTitle={EXPERIENCES_HERO.accentTitle}
                paragraphs={EXPERIENCES_HERO.paragraphs}
                ctaLabel={EXPERIENCES_HERO.ctaLabel}
                ctaHref={EXPERIENCES_HERO.ctaHref}
                backgroundImage={experienceHeroImg}
                scrollTargetId="more-than-vacation"
            />

            {/* More Than Just a Vacation */}
            <section
                id="more-than-vacation"
                className="w-full overflow-x-clip bg-white py-14 sm:py-20 lg:py-[120px]"
            >
                <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
                    <div className="grid items-start gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
                        <div data-aos="fade-right" data-aos-duration="700">
                            <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.24em] text-[#D6AD60] sm:text-[13px]">
                                {EXPERIENCES_INTRO.eyebrow}
                            </p>
                            <h2 className="text-[34px] font-semibold leading-[1.12] text-[#12261C] sm:text-[46px] md:text-[56px] lg:text-[66px]">
                                {EXPERIENCES_INTRO.title}{" "}
                                <span className="block text-[#D6AD60]">
                                    {EXPERIENCES_INTRO.accentTitle}
                                </span>
                            </h2>
                        </div>

                        <div
                            data-aos="fade-left"
                            data-aos-duration="700"
                            className="max-w-[641px] space-y-4 text-[16px] leading-[1.55] text-[#12261C] sm:space-y-6 sm:text-[18px] lg:pt-6 lg:text-[21px] lg:leading-[1.5]"
                        >
                            {EXPERIENCES_INTRO.paragraphs.map((text, index) => (
                                <p key={index}>{text}</p>
                            ))}
                        </div>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
                        {EXPERIENCE_PILLARS.map((pillar, index) => (
                            <div
                                key={pillar.number}
                                data-aos="zoom-out-down"
                                data-aos-duration={700 + index * 150}
                                data-aos-delay={index * 100}
                            >
                                <NumberedPillarCard
                                    number={pillar.number}
                                    title={pillar.title}
                                    description={pillar.description}
                                    image={pillar.image}
                                    imageAlt={pillar.imageAlt}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Your Journey, Your Way */}
            <SplitSection
                id="your-journey"
                mediaSrc={lxryJet}
                mediaAlt="Private jet at sunset"
                mediaPosition="right"
                contentClassName="bg-[#132620]"
            >
                <div
                    className="flex h-full w-full items-center bg-cover bg-center bg-no-repeat px-5 py-14 sm:px-8 sm:py-16 md:px-12 lg:px-14 lg:py-[120px] xl:px-20 xl:py-[130px]"
                    style={{ backgroundImage: `url(${lxryBg})` }}
                >
                    <div className="mx-auto w-full max-w-[560px] lg:ml-auto lg:mr-6 xl:mr-10">
                        <p
                            data-aos="fade-up"
                            data-aos-duration="650"
                            className="mb-3 text-[12px] font-bold uppercase tracking-[0.24em] text-[#D6AD60] sm:text-[13px]"
                        >
                            {JOURNEY_YOUR_WAY.eyebrow}
                        </p>

                        <h2
                            data-aos="fade-up"
                            data-aos-duration="750"
                            className="text-3xl font-medium leading-[1.1] text-white sm:text-4xl md:text-[50px] lg:text-[56px] xl:text-[62px]"
                        >
                            {JOURNEY_YOUR_WAY.title}{" "}
                            <span className="block text-[#D6AD60]">
                                {JOURNEY_YOUR_WAY.accentTitle}
                            </span>
                        </h2>

                        <div
                            data-aos="fade-up"
                            data-aos-duration="900"
                            data-aos-delay="120"
                            className="mt-5 space-y-4 text-[15px] leading-[1.6] text-white/85 sm:mt-6 sm:space-y-5 sm:text-[16px] lg:text-[17px]"
                        >
                            {JOURNEY_YOUR_WAY.paragraphs.map((text, index) => (
                                <p key={index}>{text}</p>
                            ))}
                        </div>

                        <div
                            data-aos="fade-up"
                            data-aos-duration="950"
                            data-aos-delay="180"
                            className="mt-8 sm:mt-9"
                        >
                            <Button variant="light" href="#recharge">
                                {JOURNEY_YOUR_WAY.ctaLabel}
                            </Button>
                        </div>
                    </div>
                </div>
            </SplitSection>

            {/* <RechargeSection ctaHref="#contact" /> */}
        </>
    );
}

export default ExperiencesPage;

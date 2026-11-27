import experience from "../assets/images/experience.png";
import FeatureCard from "./FeatureCard";

function Experience() {
    return (
        <section
            className="experience_sec w-full overflow-x-clip bg-white py-14 sm:py-20 lg:py-[120px]"
            id="experiences"
        >
            <div className="experience-cont mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
                {/* Heading + description */}
                <div className="experience_content grid items-start gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
                    <div
                        className="experience_heading"
                        data-aos="fade-right"
                        data-aos-duration="700"
                    >
                        <h2 className="text-[34px] font-semibold leading-[1.12] text-[#12261C] sm:text-[46px] md:text-[56px] lg:text-[70px]">
                            Creating Unforgettable{" "}
                            <span className="block text-[#D6AD60]">Experiences</span>
                        </h2>
                    </div>

                    <div
                        className="experience_description max-w-[641px] space-y-4 text-[16px] leading-[1.55] text-[#12261C] sm:space-y-6 sm:text-[18px] lg:text-[22px] lg:leading-[1.45]"
                        data-aos="fade-left"
                        data-aos-duration="700"
                    >
                        <p>
                            Phantom Travel is passionate about creating vacations that have
                            ‘holy sh*t’ moments. Whether you are someone who likes to keep these
                            beautiful moments to yourself or whether you like to do it for the
                            Gram, we leave no stone unturned in creating unforgettable
                            experiences.
                        </p>

                        <p>
                            Whether you’re an <b className="font-bold text-black">entrepreneur</b>
                            , solopreneur, influencer, solo traveller or couple - we’ll create the
                            perfect package for you to be inspired, without sacrificing
                            productivity.
                        </p>
                    </div>
                </div>

                {/* Cards */}
                <div className="experience_card mt-10 md:mt-12">
                    <div className="experience_cards grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <div data-aos="zoom-out-down" data-aos-duration="700">
                            <FeatureCard
                                title="Exquisite Locations"
                                description="Placeholder text for exquisite locations."
                            />
                        </div>
                        <div data-aos="zoom-out-down" data-aos-duration="900" data-aos-delay="100">
                            <FeatureCard
                                title="Productivity Essentials"
                                description="Placeholder text for productivity essentials."
                            />
                        </div>
                        <div data-aos="zoom-out-down" data-aos-duration="1100" data-aos-delay="200">
                            <FeatureCard
                                title="Luxury Accommodations"
                                description="Placeholder text for luxury accommodations."
                            />
                        </div>
                        <div data-aos="zoom-out-down" data-aos-duration="1300" data-aos-delay="300">
                            <FeatureCard
                                title="Tailored Activities"
                                description="Placeholder text for tailored activities."
                            />
                        </div>
                    </div>
                </div>

                {/* Image with caption */}
                <div className="sec_img relative mt-10 overflow-hidden sm:mt-14 md:mt-16">
                    <img
                        className="h-[260px] w-full object-cover sm:h-[380px] md:h-auto"
                        src={experience}
                        alt="Each journey balances the thrill of discovery with work-friendly amenities"
                    />
                    {/* Bottom gradient so the caption stays readable */}
                    <div
                        className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-transparent"
                        aria-hidden="true"
                    ></div>

                    <div
                        className="txt absolute bottom-5 left-4 right-4 max-w-[676px] sm:bottom-8 sm:left-8 sm:right-auto md:bottom-10 md:left-12 lg:left-15"
                        data-aos="fade-up"
                        data-aos-duration="800"
                    >
                        <h5 className="text-xl font-normal leading-[1.25] tracking-wide text-white sm:text-3xl md:text-[38px] lg:text-[46px] lg:leading-[1.2]">
                            Each journey balances the thrill of discovery with work-friendly
                            amenities...
                        </h5>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Experience;

import Button from "./Button";
import storyImg from "../assets/images/story.png";

/**
 * "Our story" founder narrative section with circular CTA and portrait image.
 */
function OurStorySection() {
    return (
        <section
            id="our-story"
            className="w-full bg-white py-14 sm:py-20 lg:py-[140px]"
        >
            <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                    <div
                        data-aos="fade-up"
                        data-aos-duration="800"
                        className="max-w-[590px]"
                    >
                        <h2 className="mb-6 text-4xl font-medium leading-[1.05] text-[#12261C] sm:text-5xl md:text-[68px] lg:mb-8 lg:text-[84px] xl:text-[90px]">
                            Our story
                        </h2>

                        <div className="space-y-4 text-[15px] leading-[1.65] text-[#12261C]/80 sm:space-y-5 sm:text-[17px] lg:text-[18px]">
                            <p>
                                Phantom Travel was born from my trip to Niagara Falls
                                in Canada in 2024. I was celebrating a great year after
                                so many years of failure in business, working remotely.
                                I had a quality time while still getting work done from
                                my laptop.
                            </p>
                            <p>
                                As an entrepreneur, my mission is to create an
                                environment where you can thrive, be inspired, be
                                flexible, embrace the unknown, eliminate
                                procrastination, and, at the end of it all, still get
                                sh*t done.
                            </p>
                            <p>
                                The goal is for Phantom to reinvent the travel
                                industry… are you with me?
                            </p>
                        </div>

                        <div className="mt-8 flex justify-center sm:mt-10 sm:justify-start">
                            <Button variant="circle" href="#recharge">
                                <span className="inline-block rotate-[15deg]">
                                    Get Started
                                </span>
                            </Button>
                        </div>
                    </div>

                    <div
                        data-aos="fade-up"
                        data-aos-duration="900"
                        data-aos-delay="150"
                        className="overflow-hidden"
                    >
                        <img
                            src={storyImg}
                            alt="Phantom Travel founder at Niagara Falls"
                            className="h-auto max-h-[520px] w-full object-cover object-top lg:max-h-none"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}

export default OurStorySection;

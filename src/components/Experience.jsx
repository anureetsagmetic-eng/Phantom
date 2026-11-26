import experience from "../assets/images/experience.png";
import "./Navbar";
import Navbar from "./Navbar";

function Experience() {
    return (
        <section className="experience_sec w-full bg-white py-16 md:py-30" id="#next">
            <div className="experience-cont mx-auto w-full max-w-[1440px] px-3">
                {/* Heading + description */}
                <div className="experience_content grid items-start gap-8 md:grid-cols-2 md:gap-12">
                    <div className="experience_heading">
                        <h2 className="text-[70px] font-semibold leading-[1.15] text-[#12261C] md:text-[70px]">
                            Creating Unforgettable{" "}
                            <span className="block text-[#D6AD60]">Experiences</span>
                        </h2>
                    </div>

                    <div className="experience_description max-w-[641px] space-y-6 text-[22px] leading-[1.45] text-[#12261C]">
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

                {/* Cards: add your own card component here */}
                <div className="experience_card mt-10 md:mt-12">
                    <div className="experience_cards grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                      
                    </div>
                </div>

                {/* Image with caption */}
                <div className="sec_img relative mt-14 overflow-hidden md:mt-16">
                    <img
                        className="h-[auto] w-full object-cover md:h-[auto]"
                        src={experience}
                        alt="Each journey balances the thrill of discovery with work-friendly amenities"
                    />
                    {/* Bottom gradient so the caption stays readable */}
                    <div
                        className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                        aria-hidden="true"
                    ></div>

                    <div className="txt absolute bottom-8 left-6 max-w-[676px] md:bottom-10 md:left-15">
                        <h5 className="text-2xl font-normal leading-[1.2] text-white md:text-[46px] tracking-wide ">
                            Each journey balances the thrill of discovery with work-friendly
                            amenities...
                        </h5>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Experience;
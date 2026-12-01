import Button from "./Button";
import halfPImg from "../assets/images/hf_p.png";

/**
 * Full-width dark green CTA banner encouraging visitors to request their trip.
 */
function RechargeSection({
    heading = "Ready to recharge and refocus?",
    description = "Take the first step towards a getaway thats both luxurious and inspiring",
    ctaLabel = "Request Your Trip",
    ctaHref = "#contact",
    ctaTo,
}) {
    return (
        <section
            id="recharge"
            className="relative w-full bg-[#132620] py-14 sm:py-20 lg:py-[100px]"
        >
            <img
                src={halfPImg}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-14 right-0 hidden w-[90px] select-none md:block lg:-top-24 lg:w-[135px]"
            />

            <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div
                    data-aos="fade-up"
                    data-aos-duration="800"
                    className="mx-auto max-w-[680px] text-center"
                >
                    <h3 className="text-2xl font-medium leading-[1.18] text-white sm:text-3xl md:text-[44px] lg:text-[54px]">
                        {heading}
                    </h3>
                    <p className="mt-3.5 text-[15px] leading-[1.55] text-white/80 sm:mt-4 sm:text-[17px] md:text-[18px]">
                        {description}
                    </p>
                    <div className="mt-7 sm:mt-8">
                        <Button variant="light" to={ctaTo} href={ctaHref}>
                            {ctaLabel}
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default RechargeSection;

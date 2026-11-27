import { useState } from "react";
import Button from "./Button";
import StepCard from "./StepCard";

const PLANNING_STEPS = [
    {
        number: "1.",
        title: "Tell Us About Yourself",
        description:
            "Complete a brief profile on your preferences, including work needs, lifestyle, and travel aspirations.",
    },
    {
        number: "2.",
        title: "Pick Your Travel Date",
        description:
            "Choose the best dates for your surprise journey—whether it’s a weekend getaway or a week-long retreat.",
    },
    {
        number: "3.",
        title: "Unpack the Surprise",
        description:
            "Get ready to be inspired as we unveil your destination and itinerary, crafted to align with both productivity and indulgence.",
    },
];

/**
 * Three-step "Leave The Planning to Us" process section using reusable StepCard items.
 */
function PlanningSection() {
    const [activeStep, setActiveStep] = useState("1.");

    return (
        <section
            id="how-we-work"
            className="w-full bg-white py-14 sm:py-20 lg:py-[130px]"
        >
            <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <h4
                    data-aos="fade-up"
                    data-aos-duration="700"
                    className="mb-10 text-center text-3xl font-medium leading-[1.15] text-[#12261C] sm:text-4xl md:mb-14 md:text-[48px] lg:mb-16 lg:text-[56px]"
                >
                    Leave The Planning to Us
                </h4>

                <div className="mx-auto grid max-w-[1140px] grid-cols-1 gap-5 md:grid-cols-3 lg:gap-7">
                    {PLANNING_STEPS.map((step, index) => (
                        <div
                            key={step.number}
                            data-aos="zoom-out-down"
                            data-aos-duration="800"
                            data-aos-delay={index * 150}
                        >
                            <StepCard
                                number={step.number}
                                title={step.title}
                                description={step.description}
                                isActive={activeStep === step.number}
                                onSelect={() => setActiveStep(step.number)}
                            />
                        </div>
                    ))}
                </div>

                <div
                    data-aos="fade-up"
                    data-aos-duration="700"
                    className="mt-10 text-center sm:mt-12 md:mt-14"
                >
                    <Button href="#recharge">Start your journey</Button>
                </div>
            </div>
        </section>
    );
}

export default PlanningSection;

/**
 * Reusable icon + title + description row for feature/value lists.
 */
function BenefitItem({ icon, title, description }) {
    return (
        <div className="flex items-start gap-4 sm:gap-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#132620] text-[#D6AD60] shadow-sm sm:h-12 sm:w-12">
                {icon}
            </div>
            <div>
                <h6 className="text-[17px] font-semibold leading-snug text-[#12261C] sm:text-[18px]">
                    {title}
                </h6>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#12261C]/75 sm:text-[15px]">
                    {description}
                </p>
            </div>
        </div>
    );
}

export default BenefitItem;

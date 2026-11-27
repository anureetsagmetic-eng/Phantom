/**
 * Reusable numbered step card for process/planning sections.
 */
function StepCard({ number, title, description, isActive = false, onSelect }) {
    return (
        <div
            role={onSelect ? "button" : undefined}
            tabIndex={onSelect ? 0 : undefined}
            onClick={onSelect}
            onKeyDown={
                onSelect
                    ? (e) => {
                          if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              onSelect();
                          }
                      }
                    : undefined
            }
            className={`group flex h-full flex-col items-center justify-start rounded-xl bg-white px-5 py-8 text-center transition-all duration-300 sm:px-6 sm:py-9 lg:px-7 lg:py-10 ${
                onSelect ? "cursor-pointer" : ""
            } ${
                isActive
                    ? "relative z-10 shadow-[0_24px_60px_rgba(18,38,28,0.14)] ring-1 ring-[#D6AD60]/20"
                    : "shadow-[0_10px_30px_rgba(18,38,28,0.06)] hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(18,38,28,0.12)]"
            }`}
        >
            <span className="mb-2.5 font-nohemi text-[20px] font-medium text-[#D6AD60] sm:mb-3 sm:text-[22px]">
                {number}
            </span>
            <h6 className="mb-3 text-[18px] font-semibold leading-snug text-[#12261C] sm:mb-4 sm:text-[20px]">
                {title}
            </h6>
            <p className="text-[14px] leading-[1.6] text-[#12261C]/70 sm:text-[15px]">
                {description}
            </p>
        </div>
    );
}

export default StepCard;

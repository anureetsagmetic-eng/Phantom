import starIcon from "../assets/images/star.png";

/**
 * Reusable numbered pillar card with optional thumbnail image,
 * matching the home page's card shadow, Nohemi heading, and gold accent tokens.
 */
function NumberedPillarCard({ number, title, description, image, imageAlt = "" }) {
    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgba(18,38,28,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(18,38,28,0.12)]">
            {image && (
                <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                        src={image}
                        alt={imageAlt || title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>
            )}

            <div className="flex flex-1 flex-col px-6 py-7">
                <div className="mb-5 flex items-center justify-between">
                    <span className="font-nohemi text-[22px] font-medium text-[#D6AD60]">
                        {number}
                    </span>
                    <img className="h-7 w-7 opacity-85" src={starIcon} alt="" />
                </div>

                <h3 className="text-[20px] font-semibold leading-snug text-[#12261C]">
                    {title}
                </h3>

                <p className="mt-3 text-[15px] leading-[1.6] text-[#12261C]/75">
                    {description}
                </p>
            </div>
        </article>
    );
}

export default NumberedPillarCard;

import stars from "../assets/images/star.png";
function FeatureCard({ title, description }) {
    return (
        <div className="flex h-full flex-col rounded-2xl bg-white px-6 py-7 shadow-[0_8px_24px_rgba(18,38,28,0.06)]">
            <img className="mb-5 h-8 w-8" src={stars} alt="" />
            <h6 className="text-lg font-semibold leading-snug text-[#12261C]">
                {title}
            </h6>
            <p className="mt-3 text-[15px] leading-relaxed text-[#12261C]/70">
                {description}
            </p>
        </div>
    );
}

export default FeatureCard;
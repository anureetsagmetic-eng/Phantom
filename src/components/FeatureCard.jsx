import stars from "../assets/images/star.png";
function FeatureCard({ title, description }) {
    return (
        <div className="cards">
            <div className="card_img">
                <img src={stars} alt="star" />
            </div>
            <div className="card_hd">
                <h6>
                    {title}
                </h6>
            </div>
            <div className="card_txt">
                {description}
            </div>
        </div>
    );
}

export default FeatureCard;
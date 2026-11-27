import instaIcon from "../assets/images/insta.png";
import s1 from "../assets/images/s1.png";
import s2 from "../assets/images/s2.png";
import s3 from "../assets/images/s3.png";
import s4 from "../assets/images/s4.png";
import s5 from "../assets/images/s5.png";
import s6 from "../assets/images/s6.png";
import s7 from "../assets/images/s7.png";

const GALLERY_IMAGES = [
    { src: s1, alt: "Luxury rooftop sunset view" },
    { src: s2, alt: "Modern architectural staircase interior" },
    { src: s3, alt: "Tropical resort poolside lounge" },
    { src: s4, alt: "Clear turquoise ocean getaway" },
    { src: s5, alt: "Iconic coastal luxury hotel" },
    { src: s6, alt: "Infinity pool overlooking the sea" },
    { src: s7, alt: "Serene mountain lake retreat" },
];

/**
 * Instagram social gallery strip displaying @Phantom_Travel and curated trip moments.
 * Uses smooth horizontal snap-scrolling on mobile/tablet and a 7-column row on desktop.
 */
function TravelGallerySection() {
    return (
        <section
            data-aos="fade-up"
            data-aos-duration="800"
            className="w-full bg-white py-14 sm:py-20 lg:py-[120px]"
        >
            <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-8">
                <div className="mb-8 flex items-center justify-center gap-3 sm:mb-10">
                    <img
                        src={instaIcon}
                        alt="Instagram"
                        className="h-7 w-7 sm:h-9 sm:w-9 md:h-[42px] md:w-[42px]"
                    />
                    <h6 className="mb-0 text-[17px] font-medium text-[#12261C] sm:text-[20px] md:text-[22px]">
                        <a
                            href="#"
                            className="transition-colors duration-200 hover:text-[#D6AD60]"
                        >
                            @Phantom_Travel
                        </a>
                    </h6>
                </div>

                <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-7 lg:gap-4 lg:overflow-visible lg:pb-0">
                    {GALLERY_IMAGES.map((item, index) => (
                        <a
                            key={index}
                            href="#"
                            className="group block aspect-square w-[44vw] shrink-0 snap-start overflow-hidden sm:w-[30vw] md:w-[22vw] lg:w-auto"
                        >
                            <img
                                src={item.src}
                                alt={item.alt}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default TravelGallerySection;

import FooterLinkColumn from "./FooterLinkColumn";
import NewsletterForm from "./NewsletterForm";
import btmLogo from "../assets/images/btm_logo.png";

const PRIMARY_LINKS = [
    { label: "Experiences", href: "#experiences" },
    { label: "How We Work", href: "#how-we-work" },
    { label: "Why Phantom?", href: "#why-phantom" },
    { label: "Our story", href: "#our-story" },
];

const SECONDARY_LINKS = [
    { label: "About Us", href: "#our-story" },
    { label: "Contact Us", href: "#contact" },
];

const SOCIAL_LINKS = [
    {
        label: "Instagram",
        href: "#",
        icon: (
            <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
            >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
        ),
    },
    {
        label: "Linkedin",
        href: "#",
        icon: (
            <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
        ),
    },
];

/**
 * Site footer with navigation columns, CATP badge, reusable newsletter form, and copyright bar.
 */
function Footer() {
    return (
        <footer
            id="contact"
            data-aos="fade-up"
            data-aos-duration="800"
            className="w-full border-t border-black/5 bg-[#FAFAFA]"
        >
            <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
                    <div className="flex flex-col justify-between gap-10 sm:gap-12 lg:col-span-7">
                        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
                            <FooterLinkColumn
                                title="Quick Links"
                                links={PRIMARY_LINKS}
                            />
                            <FooterLinkColumn
                                title="Quick Links"
                                links={SECONDARY_LINKS}
                            />
                            <div className="col-span-2 sm:col-span-1">
                                <FooterLinkColumn
                                    title="Follow on"
                                    links={SOCIAL_LINKS}
                                />
                            </div>
                        </div>

                        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
                            <p className="max-w-[360px] text-[14px] italic leading-[1.6] text-[#12261C]/80">
                                Each journey balances the thrill of discovery with
                                work-friendly amenities, offering an environment
                                where relaxation and productivity coexist
                                seamlessly.
                            </p>
                            <img
                                src={btmLogo}
                                alt="IBCCES Certified Autism Travel Professional"
                                className="h-auto w-[105px] shrink-0 object-contain sm:w-[115px] md:w-[128px]"
                            />
                        </div>
                    </div>

                    <div className="lg:col-span-5">
                        <NewsletterForm />
                    </div>
                </div>
            </div>

            <div className="border-t border-black/10 py-5 sm:py-6">
                <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between gap-3 px-4 text-center text-[13px] text-[#12261C]/70 sm:flex-row sm:px-6 sm:text-left lg:px-8">
                    <p>© 2024 Phantom Travel, All rights reserved.</p>
                    <ul className="flex items-center gap-6">
                        <li>
                            <a
                                href="#contact"
                                className="transition-colors duration-200 hover:text-[#D6AD60]"
                            >
                                Contact
                            </a>
                        </li>
                        <li>
                            <a
                                href="#"
                                className="transition-colors duration-200 hover:text-[#D6AD60]"
                            >
                                Privacy Policy
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer;

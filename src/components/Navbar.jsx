import { useEffect, useRef, useState } from "react";
import "./Navbar.css";
import Button from "./Button";
import logo from "../assets/images/logo.png";

const NAV_LINKS = [
    { label: "Home", href: "#home" },
    { label: "Experiences", href: "#experiences" },
    { label: "How We Work", href: "#how-we-work" },
    { label: "Why Phantom?", href: "#why-phantom" },
    { label: "Our Story", href: "#our-story" },
];

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const headerRef = useRef(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };

        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setIsOpen(false);
            }
        };

        const handleClickOutside = (e) => {
            if (headerRef.current && !headerRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("resize", handleResize);
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("resize", handleResize);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const closeMenu = () => setIsOpen(false);

    return (
        <>
            <header
                ref={headerRef}
                className="top_header sticky top-0 z-50 mx-auto w-full max-w-[1920px] bg-white/95 shadow-xs backdrop-blur-xs"
            >
                <div className="header-cont mx-auto w-full px-4 sm:px-6 lg:px-8">
                    <nav className="navbar flex items-center justify-between py-4 lg:py-6">
                        <div className="logo">
                            <a className="navbar-brand block" href="#home" onClick={closeMenu}>
                                <img
                                    className="h-8 w-auto sm:h-9 lg:h-10"
                                    src={logo}
                                    alt="Phantom Travel"
                                />
                            </a>
                        </div>

                        <button
                            className="menu-toggle relative flex h-10 w-10 items-center justify-center rounded-md text-[#12261C] transition hover:bg-black/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6AD60] lg:hidden"
                            type="button"
                            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                            aria-expanded={isOpen}
                            aria-controls="navbarSupportedContent"
                            onClick={() => setIsOpen((prev) => !prev)}
                        >
                            <span className="sr-only">Toggle navigation</span>
                            <div className="relative h-4 w-6">
                                <span
                                    className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ease-in-out ${
                                        isOpen ? "top-[7px] rotate-45" : "top-0"
                                    }`}
                                />
                                <span
                                    className={`absolute left-0 top-[7px] block h-0.5 w-6 bg-current transition-all duration-200 ease-in-out ${
                                        isOpen ? "scale-x-0 opacity-0" : "scale-x-100 opacity-100"
                                    }`}
                                />
                                <span
                                    className={`absolute left-0 block h-0.5 w-6 bg-current transition-all duration-300 ease-in-out ${
                                        isOpen ? "top-[7px] -rotate-45" : "top-[14px]"
                                    }`}
                                />
                            </div>
                        </button>

                        {/* Desktop navigation */}
                        <div className="nav-menu hidden items-center gap-6 lg:flex xl:gap-10">
                            <ul className="navbar-nav flex items-center gap-6 xl:gap-10">
                                {NAV_LINKS.map((item) => (
                                    <li key={item.label} className="nav-item">
                                        <a
                                            className="nav-link whitespace-nowrap text-[14px] font-medium uppercase tracking-wide text-black transition-colors duration-200 hover:text-[#D4A857] xl:text-[15px]"
                                            href={item.href}
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>

                            <div className="right_header">
                                <div className="header_btn">
                                    <Button href="#contact">Contact us</Button>
                                </div>
                            </div>
                        </div>
                    </nav>
                </div>

                {/* Absolute dropdown menu for mobile & tablet */}
                <div
                    id="navbarSupportedContent"
                    aria-hidden={!isOpen}
                    className={`absolute left-0 right-0 top-full z-50 border-t border-black/10 bg-white/98 shadow-[0_20px_45px_rgba(18,38,28,0.14)] backdrop-blur-md transition-all duration-300 ease-out lg:hidden ${
                        isOpen
                            ? "visible translate-y-0 opacity-100 pointer-events-auto"
                            : "invisible -translate-y-2 opacity-0 pointer-events-none"
                    }`}
                >
                    <div className="mx-auto w-full px-4 pb-6 pt-4 sm:px-6">
                        <ul className="flex flex-col space-y-1">
                            {NAV_LINKS.map((item) => (
                                <li key={item.label}>
                                    <a
                                        href={item.href}
                                        onClick={closeMenu}
                                        tabIndex={isOpen ? 0 : -1}
                                        className="block rounded-md px-2 py-2.5 text-[15px] font-medium uppercase tracking-wide text-[#12261C] transition-colors duration-200 hover:bg-[#132620]/5 hover:text-[#D6AD60]"
                                    >
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-4 px-2">
                            <Button
                                href="#contact"
                                onClick={closeMenu}
                                tabIndex={isOpen ? 0 : -1}
                                className="w-full sm:w-auto"
                            >
                                Contact us
                            </Button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="w-full bg-[#12261C] px-4 py-2.5 text-center text-[13px] font-medium leading-snug text-[#D4A857] sm:py-3 sm:text-[15px] md:text-[16px]">
                Phantom Travel is a luxury surprise travel agency designed for entrepreneurs and solopreneurs…
            </div>
        </>
    );
}

export default Navbar;

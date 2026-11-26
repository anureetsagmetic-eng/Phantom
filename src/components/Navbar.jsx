import "./Navbar.css";
import Button from "./Button";
import logo from "../assets/images/logo.png";

function Navbar() {
    return (

        <>
            <header className="top_header w-full bg-white max-w-[1920px] mx-auto">
                <div className="header-cont mx-auto w-full px-6 md:px-8">
                    <nav className="navbar flex items-center justify-between py-6">
                        <div className="logo">
                            <a className="navbar-brand block" href="#">
                                <img className="h-10 w-auto" src={logo} alt="Phantom Travel" />
                            </a>
                        </div>

                        <button
                            className="menu-toggle flex flex-col gap-1 md:hidden"
                            type="button"
                            aria-label="Toggle navigation"
                        >
                            <span className="icon-bar block h-0.5 w-6 bg-black"></span>
                            <span className="icon-bar block h-0.5 w-6 bg-black"></span>
                            <span className="icon-bar block h-0.5 w-6 bg-black"></span>
                        </button>

                        <div className="nav-menu hidden items-center gap-10 md:flex" id="navbarSupportedContent">
                            <ul className="navbar-nav flex items-center gap-10">
                                <li className="nav-item">
                                    <a className="nav-link text-[15px] uppercase tracking-wide font-medium text-black hover:text-[#D4A857]" href="#">Home</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link text-[15px] uppercase tracking-wide font-medium text-black hover:text-[#D4A857]" href="#">Experiences</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link text-[15px] uppercase tracking-wide font-medium text-black hover:text-[#D4A857]" href="#">How We Work</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link text-[15px] uppercase tracking-wide font-medium text-black hover:text-[#D4A857]" href="#">Why Phantom?</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link text-[15px] uppercase tracking-wide font-medium text-black hover:text-[#D4A857]" href="#">Our Story</a>
                                </li>
                            </ul>

                            <div className="right_header">
                                <div className="header_btn">
                                    <Button> Contact us</Button>
                                </div>
                            </div>
                        </div>
                    </nav>
                </div>
            </header>

            <div className="w-full bg-[#12261C] py-3 text-center text-[16px] text-medium text-[#D4A857]">
                Phantom Travel is a luxury surprise travel agency designed for entrepreneurs and solopreneurs…
            </div>
        </>
    )
}

export default Navbar;
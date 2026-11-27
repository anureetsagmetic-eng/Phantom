import { useEffect, useState } from "react";
import lightLogo from "../assets/images/lyt-logo.png";
import lxryBg from "../assets/images/lxry.png";

/**
 * Modern luxury initial preloader matching Phantom Travel's dark green & gold aesthetic.
 */
function PageLoader({ onFinish }) {
    const [progress, setProgress] = useState(0);
    const [isExiting, setIsExiting] = useState(false);
    const [isMounted, setIsMounted] = useState(true);

    useEffect(() => {
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const duration = 2000;
        const start = performance.now();
        let frameId;

        const tick = (now) => {
            const elapsed = now - start;
            const ratio = Math.min(elapsed / duration, 1);
            // Smooth ease-out curve
            const eased = 1 - Math.pow(1 - ratio, 3);
            setProgress(Math.round(eased * 100));

            if (ratio < 1) {
                frameId = requestAnimationFrame(tick);
            } else {
                setIsExiting(true);
            }
        };

        frameId = requestAnimationFrame(tick);

        return () => {
            cancelAnimationFrame(frameId);
            document.body.style.overflow = previousOverflow;
        };
    }, []);

    useEffect(() => {
        if (!isExiting) return;

        const timer = setTimeout(() => {
            document.body.style.overflow = "";
            setIsMounted(false);
            if (onFinish) onFinish();
        }, 650);

        return () => clearTimeout(timer);
    }, [isExiting, onFinish]);

    if (!isMounted) return null;

    return (
        <div
            role="status"
            aria-label="Loading Phantom Travel"
            className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#132620] px-6 transition-all duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
                isExiting
                    ? "-translate-y-full opacity-0 pointer-events-none"
                    : "translate-y-0 opacity-100"
            }`}
        >
            {/* Subtle watermark background texture */}
            <div
                className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-50"
                style={{ backgroundImage: `url(${lxryBg})` }}
                aria-hidden="true"
            />

            <div className="relative z-10 flex flex-col items-center text-center">
                {/* Animated orbital gold ring + brand mark */}
                <div className="relative mb-7 flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
                    <span
                        className="absolute inset-0 rounded-full border border-[#D6AD60]/20"
                        aria-hidden="true"
                    />
                    <span
                        className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[#D6AD60] border-r-[#D6AD60]/50"
                        style={{ animationDuration: "1.4s" }}
                        aria-hidden="true"
                    />
                    <span className="font-nohemi text-3xl font-medium tracking-wider text-[#F4EBD0] sm:text-4xl">
                        P
                    </span>
                </div>

                {/* Brand Logo */}
                <img
                    src={lightLogo}
                    alt="Phantom Travel"
                    className="mb-6 h-auto w-[170px] sm:w-[210px]"
                />

                {/* Sleek progress bar */}
                <div className="h-[2px] w-[210px] overflow-hidden rounded-full bg-[#D6AD60]/20 sm:w-[260px]">
                    <div
                        className="h-full bg-gradient-to-r from-[#D6AD60] via-[#F4EBD0] to-[#D6AD60] transition-[width] duration-75 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Tagline & percentage */}
                <div className="mt-4 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-[#D6AD60]/90 sm:text-[12px]">
                    <span>Embrace the unexpected</span>
                    <span className="text-[#F4EBD0]/70 tabular-nums">{progress}%</span>
                </div>
            </div>
        </div>
    );
}

export default PageLoader;

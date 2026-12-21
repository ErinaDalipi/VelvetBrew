
import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        window.addEventListener("resize", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    useEffect(() => {
        setOpen(false);
    }, [location.pathname]);

    const links = [
        { name: "Home", href: "/#home" },
        { name: "Our Story", href: "/#story" },
        { name: "Menu", href: "/menu" },
    ];

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50
                transition-all duration-500 ${
                scrolled || open
                    ? "bg-[#F5E5D8]/95 backdrop-blur-xl shadow-sm"
                    : "bg-[#F5E5D8]/95 backdrop-blur-xl"
            }`}
        >
            <nav className="max-w-[1600px] mx-auto
                px-5 lg:px-16 h-[70px] lg:h-24
                flex items-center justify-between">

                {/* Logo */}
                <a href="/" className="logo flex items-center gap-3">
                    <img
                        src="/velvet-brew-logo.png"
                        alt="Velvet Brew Logo"
                        className="w-12 h-12 object-contain"
                    />

                    <div>
                        <span className="block font-bold tracking-[0.2em] text-xs lg:text-sm">
                            VELVET BREW
                        </span>

                        <span className="block text-[8px] lg:text-[9px] tracking-[0.35em] uppercase">
                            Coffee in motion
                        </span>
                    </div>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center gap-10">
                    {links.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="nav-link text-sm font-medium"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                <Link
                    to="/menu"
                    className="hidden lg:flex items-center gap-3 rounded-full border border-[#2D1B12] px-6 py-3 text-sm hover:bg-[#2D1B12] hover:text-white transition-all duration-300"
                >
                    Explore Menu
                    <ArrowUpRight size={17} />
                </Link>

                {/* Mobile Hamburger */}
                <button
                    className="lg:hidden w-11 h-11 flex items-center justify-center"
                    aria-label={open ? "Close menu" : "Open menu"}
                    aria-expanded={open}
                    onClick={() => setOpen(!open)}
                >
                    {open ? (
                        <X size={24} strokeWidth={1.5} />
                    ) : (
                        <Menu size={24} strokeWidth={1.5} />
                    )}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {open && (
                <div className="lg:hidden bg-[#F5E5D8]
                    px-6 py-8 border-t border-[#2D1B12]/10">

                    <div className="flex flex-col gap-6">
                        {links.map((link, index) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="flex items-center gap-5
                                    border-b border-[#2D1B12]/15 pb-5"
                            >
                                <span className="text-xs text-[#926343]">
                                    0{index + 1}
                                </span>

                                <span className="font-['Cormorant_Garamond']
                                    text-3xl">
                                    {link.name}
                                </span>

                                <ArrowUpRight size={18} className="ml-auto" />
                            </a>
                        ))}

                        <Link
                            to="/menu"
                            onClick={() => setOpen(false)}
                            className="flex items-center justify-center
                                gap-4 rounded-full bg-[#2D1B12]
                                text-[#F5E5D8] py-4 mt-3"
                        >
                            Explore Menu
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}

import React, { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { FaBars } from "react-icons/fa";
import { IoCloseSharp } from "react-icons/io5";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const menuLinks = [
    { name: "Home", to: "home" },
    { name: "About", to: "about" },
    { name: "Services", to: "services" },
    { name: "Packages", to: "packages" },
    { name: "Why Us", to: "whyus" },
    { name: "Contact", to: "contact" },
  ];

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.height = "100vh";
    } else {
      document.body.style.overflow = "";
      document.body.style.height = "";
    }
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        menuOpen
          ? "bg-black py-4"
          : scrolled
          ? "bg-black/90 backdrop-blur-md py-4 shadow-lg"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1440px] mx-auto flex justify-between items-center lg:px-[100px] px-7 relative z-[70]">

        {/* LOGO */}
        <div className="flex items-baseline gap-1 cursor-pointer">
          <h1 className="text-[#FF5100] font-black lg:text-[40px] text-3xl tracking-tighter leading-none">
            GLOBESPRINT
          </h1>
          <div className="w-[8px] h-[8px] bg-white rounded-full mb-[4px]"></div>
        </div>

        {/* DESKTOP MENU */}
        <nav className="hidden lg:block">
          <ul className="flex gap-10 text-white text-[17px] font-medium tracking-wide">
            {menuLinks.map((link, i) => (
              <li key={i}>
                <Link
                  to={link.to}
                  smooth={true}
                  duration={500}
                  offset={-80}
                  className="cursor-pointer hover:text-[#FF5100] transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* MOBILE ICON */}
        <div
          className="lg:hidden text-white text-3xl cursor-pointer relative z-[80]"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <IoCloseSharp /> : <FaBars />}
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <div
        className={`fixed inset-0 bg-black transition-all duration-500 ease-in-out z-[60] flex flex-col items-center justify-center gap-10 ${
          menuOpen
            ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
            : "-translate-y-full opacity-0 scale-95 pointer-events-none"
        }`}
      >
        {menuLinks.map((link, index) => (
          <Link
            key={index}
            to={link.to}
            smooth={true}
            duration={500}
            offset={-80}
            onClick={() => setMenuOpen(false)}
            className="text-white text-3xl font-bold hover:text-[#FF5100] transition-all active:scale-95 cursor-pointer"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </header>
  );
}

export default Header;
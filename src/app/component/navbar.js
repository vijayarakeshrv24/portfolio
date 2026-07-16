"use client";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setScrolled(scrollPosition > 20);

      const sections = ['home', 'about', 'projects', 'contact'];
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }

    setOpen(false);
  };

  const navItems = [
    { href: "#about", label: "About me" },
    { href: "#projects", label: "Projects" }
  ];

  return (
    <nav
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${scrolled
        ? 'bg-black/95 backdrop-blur-md shadow-lg'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-5">
        {/* Logo */}
        <div className="group cursor-pointer" onClick={(e) => handleNavClick(e, '#home')}>
          <h1 className="text-lg font-bold tracking-wider text-white uppercase">
            VIJAYARAKESH R
          </h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex gap-8 font-medium">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`text-sm tracking-wide transition-all duration-300 hover:text-[#FF4500] py-2 ${activeSection === item.href.substring(1) ? 'text-[#FF4500]' : 'text-white/60'
                    }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <button
            onClick={(e) => handleNavClick(e, '#contact')}
            className="bg-[#FF4500] text-white px-6 py-2.5 rounded-full text-sm font-semibold tracking-wide hover:bg-[#FF5722] hover:shadow-lg hover:shadow-[#FF4500]/20 transition-all duration-300"
          >
            CONTACT
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 rounded-lg hover:bg-white/10 transition-colors duration-200 text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle mobile menu"
        >
          <div className="relative w-6 h-6">
            <Menu
              size={24}
              className={`absolute transition-all duration-300 ${open ? 'rotate-180 opacity-0' : 'rotate-0 opacity-100'
                }`}
            />
            <X
              size={24}
              className={`absolute transition-all duration-300 ${open ? 'rotate-0 opacity-100' : '-rotate-180 opacity-0'
                }`}
            />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${open
          ? 'max-h-96 opacity-100'
          : 'max-h-0 opacity-0'
          }`}
      >
        <div className="bg-black/95 backdrop-blur-md border-t border-white/5">
          <ul className="flex flex-col gap-1 px-6 py-4 font-medium">
            {navItems.map((item, index) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block py-3 px-4 rounded-lg transition-all duration-200 text-sm tracking-wide hover:bg-[#FF4500]/10 hover:text-[#FF4500] ${activeSection === item.href.substring(1)
                    ? 'text-[#FF4500] bg-[#FF4500]/10'
                    : 'text-white/60'
                    }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-4 border-t border-white/5 mt-2">
              <button
                onClick={(e) => handleNavClick(e, '#contact')}
                className="w-full bg-[#FF4500] text-white py-3 px-4 rounded-full font-semibold text-sm tracking-wide hover:bg-[#FF5722] transition-all duration-300"
              >
                CONTACT
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
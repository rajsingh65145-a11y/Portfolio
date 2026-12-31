import { useState, useEffect } from "react";
import { Menu, X, Terminal, ArrowUpRight } from "lucide-react";
import { personalInfo, navLinks } from "../data/personalInfo";

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      const scrollPosition = window.scrollY + 180;
      for (const link of navLinks) {
        const sectionElement = document.getElementById(link.id);
        if (sectionElement) {
          const top = sectionElement.offsetTop;
          const height = sectionElement.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLinkClick = (id) => {
    setActiveSection(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FFF5E9]/90 backdrop-blur-md border-b border-[#FF8066]/35 py-3 shadow-lg shadow-[#D94F30]/10"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          className="flex items-center justify-between"
          aria-label="Main Navigation"
        >
          {/* Left: Portfolio Brand Logo */}
          <a
            href="#home"
            onClick={() => handleLinkClick("home")}
            className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D94F30] rounded-lg"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#FF8066]/20 to-[#D94F30]/15 border border-[#FF8066]/50 flex items-center justify-center group-hover:border-[#D94F30] transition-colors">
              <Terminal className="w-4 h-4 text-[#D94F30]" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-bold tracking-wider text-[#2B110B] group-hover:text-[#D94F30] transition-colors">
                {personalInfo.brandName}
              </span>
              <span className="text-[10px] text-[#6E3224] font-mono tracking-widest uppercase">
                {personalInfo.name}
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation Links */}
          <ul className="hidden md:flex items-center gap-1 bg-[#FFF9F2]/85 border border-[#FF8066]/35 rounded-full px-2 py-1.5 backdrop-blur-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.id)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D94F30] ${
                      isActive
                        ? "bg-[#D94F30]/15 text-[#D94F30] border border-[#D94F30]/35 shadow-sm"
                        : "text-[#6E3224] hover:text-[#2B110B] hover:bg-[#FF8066]/15 border border-transparent"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: CTA Button (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#contact"
              onClick={() => handleLinkClick("contact")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-gradient-to-r from-[#D94F30] to-[#FF8066] text-[#FFF5E9] hover:opacity-95 transition-all shadow-md shadow-[#D94F30]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D94F30]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2.5 rounded-xl bg-[#FFF9F2] border border-[#FF8066]/40 text-[#2B110B] hover:text-[#D94F30] hover:border-[#D94F30]/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D94F30]"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </nav>

        {/* Responsive Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-3 p-4 rounded-2xl bg-[#FFF9F2]/95 border border-[#FF8066]/40 backdrop-blur-xl shadow-2xl shadow-[#D94F30]/10">
            <ul className="flex flex-col space-y-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => handleLinkClick(link.id)}
                      className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? "bg-[#D94F30]/15 text-[#D94F30] border border-[#D94F30]/35"
                          : "text-[#6E3224] hover:bg-[#FF8066]/15 hover:text-[#2B110B]"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 pt-3 border-t border-[#FF8066]/25">
              <a
                href="#contact"
                onClick={() => handleLinkClick("contact")}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#D94F30] to-[#FF8066] text-[#FFF5E9] shadow-md shadow-[#D94F30]/20"
              >
                <span>Contact Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
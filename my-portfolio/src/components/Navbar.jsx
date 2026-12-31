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
          ? "bg-[#F5F5F5]/90 backdrop-blur-md border-b border-[#D9DDE5] py-3 shadow-lg shadow-[#343A46]/5"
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
            className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] rounded-lg"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#A78BFA]/20 to-[#D9DDE5]/60 border border-[#A78BFA]/50 flex items-center justify-center group-hover:border-[#A78BFA] transition-colors">
              <Terminal className="w-4 h-4 text-[#A78BFA]" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-bold tracking-wider text-[#343A46] group-hover:text-[#A78BFA] transition-colors">
                {personalInfo.brandName}
              </span>
              <span className="text-[10px] text-[#343A46]/70 font-mono tracking-widest uppercase">
                {personalInfo.name}
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation Links */}
          <ul className="hidden md:flex items-center gap-1 bg-[#D9DDE5]/55 border border-[#D9DDE5] rounded-full px-2 py-1.5 backdrop-blur-sm">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => handleLinkClick(link.id)}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
                      isActive
                        ? "bg-[#A78BFA]/20 text-[#343A46] border border-[#A78BFA]/60 shadow-sm"
                        : "text-[#343A46]/75 hover:text-[#343A46] hover:bg-[#F5F5F5]/80 border border-transparent"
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold bg-[#343A46] text-[#F5F5F5] hover:bg-[#A78BFA] hover:text-[#343A46] transition-all shadow-md shadow-[#343A46]/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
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
            className="md:hidden p-2.5 rounded-xl bg-[#D9DDE5]/70 border border-[#D9DDE5] text-[#343A46] hover:text-[#A78BFA] hover:border-[#A78BFA]/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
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
          <div className="md:hidden mt-3 p-4 rounded-2xl bg-[#F5F5F5]/95 border border-[#D9DDE5] backdrop-blur-xl shadow-2xl shadow-[#343A46]/10">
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
                          ? "bg-[#A78BFA]/20 text-[#343A46] border border-[#A78BFA]/50"
                          : "text-[#343A46]/75 hover:bg-[#D9DDE5]/60 hover:text-[#343A46]"
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 pt-3 border-t border-[#D9DDE5]">
              <a
                href="#contact"
                onClick={() => handleLinkClick("contact")}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#343A46] text-[#F5F5F5] hover:bg-[#A78BFA] hover:text-[#343A46] shadow-md shadow-[#343A46]/15"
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
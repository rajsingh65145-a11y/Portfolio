import { ArrowUp, Terminal, Heart } from "lucide-react";
import { personalInfo, navLinks } from "../data/personalInfo";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (    
    <footer className="bg-[#FFF5E9] border-t border-[#FF8066]/30 py-12 px-4 sm:px-6 lg:px-8 text-[#6E3224]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Brand Identity */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 text-[#2B110B] font-bold tracking-wider hover:text-[#D94F30] transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-[#FF8066]/15 border border-[#FF8066]/50 flex items-center justify-center">
              <Terminal className="w-4 h-4 text-[#D94F30]" />
            </div>
            <span>{personalInfo.brandName}</span>
          </a>
          <p className="text-xs text-[#6E3224] mt-2 max-w-xs">
            Interactive 3D Developer Portfolio built with React, Three.js, Tailwind CSS, and GSAP.
          </p>
        </div>

        {/* Center: Quick Navigation Links */}
        <ul className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="text-[#6E3224] hover:text-[#D94F30] transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Scroll To Top Button */}
        <a
          href="#home"
          aria-label="Scroll back to top"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFF9F2] border border-[#FF8066]/40 hover:border-[#D94F30] text-xs font-mono text-[#2B110B] hover:text-[#D94F30] transition-all"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#D94F30]" />
        </a>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-[#FF8066]/25 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6E3224]">
        <p>
          &copy; {currentYear} {personalInfo.name}. All rights reserved.
        </p>
        <p className="inline-flex items-center gap-1.5 font-mono">
          <span>Crafted with React, Three.js &</span>
          <Heart className="w-3.5 h-3.5 text-[#D94F30] fill-[#D94F30]" />
        </p>
      </div>
    </footer>
  );
}

export default Footer;
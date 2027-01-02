import { ArrowUp, Terminal, Heart } from "lucide-react";
import { personalInfo, navLinks } from "../data/personalInfo";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (      
    <footer className="bg-[#41644A] border-t border-[#26352A]/20 py-12 px-4 sm:px-6 lg:px-8 text-[#E4EBDD]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Brand Identity */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <a
            href="#home"
            className="inline-flex items-center gap-2.5 text-[#E4EBDD] font-bold tracking-wider hover:text-[#B9C6B0] transition-colors"
          >
            <div className="w-8 h-8 rounded-lg bg-[#E4EBDD]/15 border border-[#E4EBDD]/35 flex items-center justify-center">
              <Terminal className="w-4 h-4 text-[#E4EBDD]" />
            </div>
            <span>{personalInfo.brandName}</span>
          </a>
          <p className="text-xs text-[#E4EBDD]/80 mt-2 max-w-xs">
            Interactive 3D Developer Portfolio built with React, Three.js, Tailwind CSS, and GSAP.
          </p>
        </div>

        {/* Center: Quick Navigation Links */}
        <ul className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-medium">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                className="text-[#E4EBDD]/85 hover:text-[#B9C6B0] transition-colors"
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
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#E4EBDD] border border-[#E4EBDD] hover:bg-[#B9C6B0] hover:border-[#B9C6B0] text-xs font-mono text-[#26352A] transition-all"
        >
          <span>Top</span>
          <ArrowUp className="w-3.5 h-3.5 text-[#41644A]" />
        </a>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-[#E4EBDD]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E4EBDD]/80">
        <p>
          &copy; {currentYear} {personalInfo.name}. All rights reserved.
        </p>
        <p className="inline-flex items-center gap-1.5 font-mono">
          <span>Crafted with React, Three.js &</span>
          <Heart className="w-3.5 h-3.5 text-[#B9C6B0] fill-[#B9C6B0]" />
        </p>
      </div>
    </footer>
  );
}

export default Footer;
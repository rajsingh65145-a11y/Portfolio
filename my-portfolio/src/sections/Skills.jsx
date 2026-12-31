import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { Sparkles, ChevronDown, Code2, Server, Database, Wrench } from "lucide-react";
import { skillCategories } from "../data/skills";

// Official technology logos / icons styled strictly within the portfolio palette
function TechLogo({ id }) {
  switch (id) {
    case "html":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3z" />
          <path d="M8.5 8h7l-.3 3H9l.3 3 2.7.8 2.7-.8.2-2" />
        </svg>
      );
    case "css":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 3h16l-1.5 15L12 21l-6.5-3L4 3z" />
          <path d="M8 8h8l-3.5 3.5h3l-.5 3.5-3 1-3-1-.2-1.5" />
        </svg>
      );
    case "javascript":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M10.5 11.5v4.2a1.8 1.8 0 0 1-3.3 1" />
          <path d="M16.5 12a1.8 1.8 0 0 0-3 .3c-.3.9.4 1.5 1.5 1.9 1.2.4 1.8 1 1.5 2a1.9 1.9 0 0 1-3.3.5" />
        </svg>
      );
    case "react":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)" />
        </svg>
      );
    case "typescript":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" />
          <path d="M7.5 11h5" />
          <path d="M10 11v6.5" />
          <path d="M17 12a1.7 1.7 0 0 0-2.8.3c-.3.8.4 1.4 1.4 1.8 1.1.4 1.7.9 1.4 1.9a1.8 1.8 0 0 1-3 .5" />
        </svg>
      );
    case "tailwind":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
        </svg>
      );
    case "nodejs":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2.5l8.2 4.75v9.5L12 21.5l-8.2-4.75v-9.5L12 2.5z" />
          <path d="M9.5 14.5v-5l5 5v-5" />
        </svg>
      );
    case "mongodb":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3c3.5 3.8 5 7.4 5 10.6 0 3.2-2.1 5.6-5 6.9-2.9-1.3-5-3.7-5-6.9C7 10.4 8.5 6.8 12 3z" />
          <path d="M12 8v13" />
        </svg>
      );
    case "express":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3.5 12h7.5c0-2.5-1.6-4-3.7-4-2.2 0-3.8 1.8-3.8 4.2 0 2.5 1.6 4.3 4 4.3 1.3 0 2.4-.5 3.1-1.3" />
          <path d="M14 8.5l6.5 7.5" />
          <path d="M20.5 8.5L14 16" />
        </svg>
      );
    case "postgresql":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case "nextjs":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9 15.5v-7l7.5 9.5" />
          <path d="M15 8.5v4" />
        </svg>
      );
    case "redis":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4l8 3.5-8 3.5-8-3.5L12 4z" />
          <path d="M4 12l8 3.5 8-3.5" />
          <path d="M4 16.5L12 20l8-3.5" />
        </svg>
      );
    case "docker":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 13h15.5c1.5 0 2.5-.8 3-2-1-.6-2.2-.5-3 .1-.3-1.1-1-1.9-1.8-2.4" />
          <path d="M3 13c.5 4 3.5 6.5 8.5 6.5 4.8 0 8.2-2.6 9.5-7" />
          <rect x="6" y="9.5" width="2.5" height="2" />
          <rect x="9.5" y="9.5" width="2.5" height="2" />
          <rect x="13" y="9.5" width="2.5" height="2" />
          <rect x="9.5" y="6.5" width="2.5" height="2" />
        </svg>
      );
    case "mysql":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 17c2.5-4 5.5-8 9.5-9.5 2-.7 4.2-.2 5.5 1.5-1.5 0-2.8.8-3.2 2 .8.5 1.8.6 2.7.3-.9 2-2.9 3.2-5 3.2-1.8 0-3.2-.6-4.5-1.3-1.4 1-2.8 2.4-5 3.8z" />
          <circle cx="15.5" cy="9.5" r="0.6" fill="currentColor" />
        </svg>
      );
    case "postman":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 14.5l6.5-6.5" />
          <path d="M12.5 7.5h3.5v3.5" />
          <circle cx="9.5" cy="14.5" r="1.5" fill="currentColor" />
        </svg>
      );
    case "swagger":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M9.5 8.5c-1 0-1.5.6-1.5 1.5v1c0 .7-.5 1-1 1 .5 0 1 .3 1 1v1c0 .9.5 1.5 1.5 1.5" />
          <path d="M14.5 8.5c1 0 1.5.6 1.5 1.5v1c0 .7.5 1 1 1-.5 0-1 .3-1 1v1c0 .9-.5 1.5-1.5 1.5" />
          <circle cx="12" cy="12" r="0.8" fill="currentColor" />
        </svg>
      );
    case "vercel":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 4L21 20H3L12 4Z" />
        </svg>
      );
    case "vscode":
      return (
        <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17 3l4 2v14l-4 2-9-8.5L4 16l-1.5-1.2L6.8 12 2.5 9.2 4 8l4 3.5L17 3z" />
          <path d="M17 3v18" />
        </svg>
      );
    default:
      return <Sparkles className="w-6 h-6" />;
  }
}

const categoryIconMap = {
  frontend: Code2,
  backend: Server,
  databases: Database,
  tools: Wrench,
};

const gridColsMap = {
  frontend: "grid-cols-2 sm:grid-cols-3 md:grid-cols-6",
  backend: "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7",
  databases: "grid-cols-2 sm:grid-cols-4",
  tools: "grid-cols-2 sm:grid-cols-3 md:grid-cols-5",
};

function SkillCategoryPanel({ category, isExpanded, onToggle }) {
  const gridRef = useRef(null);
  const CategoryIcon = categoryIconMap[category.id] || Code2;
  const gridColsClass =
    gridColsMap[category.id] || "grid-cols-2 sm:grid-cols-3 md:grid-cols-4";

  useEffect(() => {
    if (!isExpanded || !gridRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const cards = gridRef.current.querySelectorAll(".skill-card-item");
      gsap.fromTo(
        cards,
        { opacity: 0, y: 16, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.35,
          stagger: 0.05,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [isExpanded]);

  return (
    <div
      className={`group rounded-2xl bg-[#E4EBDD] border transition-all duration-300 overflow-hidden ${
        isExpanded
          ? "border-[#41644A] shadow-md shadow-[#26352A]/15"
          : "border-[#41644A]/25 hover:border-[#41644A] shadow-sm shadow-[#26352A]/10 hover:-translate-y-0.5"
      }`}
    >
      {/* Top Forest Green Accent Strip */}
      <div
        className={`h-1 w-full bg-[#41644A] transition-opacity duration-300 ${
          isExpanded ? "opacity-100" : "opacity-65 group-hover:opacity-100"
        }`}
      />

      {/* Interactive Category Header Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isExpanded}
        aria-controls={`skills-panel-${category.id}`}
        className="w-full p-5 sm:p-6 flex items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#41644A]"
      >
        <div className="flex items-center gap-4 min-w-0">
          <div
            className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 ${
              isExpanded
                ? "bg-[#41644A] border-[#41644A] text-[#E4EBDD] scale-105"
                : "bg-[#B9C6B0]/45 border-[#41644A]/25 text-[#41644A] group-hover:border-[#41644A]"
            }`}
          >
            <CategoryIcon className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <h3 className="text-lg sm:text-xl font-bold text-[#26352A] group-hover:text-[#41644A] transition-colors truncate">
              {category.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#26352A]/80 mt-0.5 line-clamp-2">
              {category.subtitle}
            </p>
          </div>
        </div>

        {/* Right: Count Pill + Animated Expand/Collapse Indicator */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline-flex px-3 py-1 rounded-full text-xs font-mono bg-[#B9C6B0]/45 border border-[#41644A]/25 text-[#26352A]">
            {category.countLabel}
          </span>

          <div
            className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all duration-300 ${
              isExpanded
                ? "bg-[#41644A] border-[#41644A] text-[#E4EBDD]"
                : "bg-[#B9C6B0]/45 border-[#41644A]/25 text-[#26352A] group-hover:border-[#41644A]"
            }`}
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-300 ${
                isExpanded ? "rotate-180 text-[#E4EBDD]" : "rotate-0"
              }`}
            />
          </div>
        </div>
      </button>

      {/* Smooth Expandable Skill Cards Grid */}
      <div
        id={`skills-panel-${category.id}`}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          isExpanded
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div
            ref={gridRef}
            className="px-5 sm:px-6 pb-6 pt-4 border-t border-[#41644A]/20"
          >
            <div className={`grid ${gridColsClass} gap-3.5`}>
              {category.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="skill-card-item group/card rounded-xl p-4 bg-[#B9C6B0]/35 border border-[#41644A]/20 hover:border-[#41644A] hover:bg-[#B9C6B0]/55 hover:-translate-y-1 hover:scale-[1.03] transition-all duration-200 flex flex-col items-center justify-center text-center gap-2.5"
                >
                  <div className="w-11 h-11 rounded-lg bg-[#E4EBDD] border border-[#41644A]/25 flex items-center justify-center text-[#26352A] group-hover/card:text-[#41644A] group-hover/card:border-[#41644A] group-hover/card:scale-110 transition-all duration-200">
                    <TechLogo id={skill.id} />
                  </div>
                  <span className="text-xs sm:text-sm font-semibold font-mono text-[#26352A] leading-tight">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Skills() {
  const [expandedCategory, setExpandedCategory] = useState(null);

  const handleToggle = (categoryId) => {
    setExpandedCategory((prev) => (prev === categoryId ? null : categoryId));
  };

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#B9C6B0] border-t border-[#41644A]/20 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#E4EBDD]/30 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E4EBDD] border border-[#41644A]/30 text-[#26352A] text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#41644A]" />
            <span>Technical Arsenal</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#26352A]">
            My{" "}
            <span className="text-[#41644A]">
              Skills & Stack
            </span>
          </h2>

          <p className="mt-4 text-[#26352A]/85 text-sm sm:text-base max-w-2xl">
            Explore my core frontend and backend technologies—select a category below to inspect the stack.
          </p>
        </div>

        {/* Interactive Two-Category Stack */}
        <div className="max-w-5xl mx-auto flex flex-col gap-5">
          {skillCategories.map((category) => (
            <SkillCategoryPanel
              key={category.id}
              category={category}
              isExpanded={expandedCategory === category.id}
              onToggle={() => handleToggle(category.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;

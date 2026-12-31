import { useState, useRef } from "react";
import {
  Sparkles,
  ExternalLink,
  Code2,
  ArrowUpRight,
} from "lucide-react";
import { projectsData } from "../data/projects";
import { CustomProjectArtwork } from "../components/ProjectArtwork";
import ProjectDetailsModal from "../components/ProjectDetailsModal";

// Reusable GitHub SVG Icon
function GitHubIcon() {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

// Check if device supports fine pointer & user hasn't requested reduced motion
function canUsePointerEffects() {
  if (typeof window === "undefined") return false;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  return hasFinePointer && !prefersReduced;
}

// Single Interactive Project Card Component
function ProjectCard({ project, onOpenDetails }) {
  const cardRef = useRef(null);
  const [imgError, setImgError] = useState(false);
  const [linkNotice, setLinkNotice] = useState("");
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [magneticOffset, setMagneticOffset] = useState({
    github: { x: 0, y: 0 },
    live: { x: 0, y: 0 },
  });

  const hasGithub = Boolean(
    project.githubUrl && project.githubUrl.trim() !== "" && project.githubUrl !== "#"
  );
  const hasLive = Boolean(
    project.liveUrl && project.liveUrl.trim() !== "" && project.liveUrl !== "#"
  );

  const handlePlaceholderClick = (e, type) => {
    e.stopPropagation();
    setLinkNotice(`Add ${type} URL in src/data/projects.js`);
    setTimeout(() => setLinkNotice(""), 3000);
  };

  const handleCardMouseMove = (e) => {
    if (!canUsePointerEffects() || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -5.5;
    const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 5.5;
    setTilt({ rotateX, rotateY });
  };

  const handleCardMouseEnter = () => {
    if (canUsePointerEffects()) {
      setIsHovered(true);
    }
  };

  const handleCardMouseLeave = () => {
    setIsHovered(false);
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const handleButtonMouseMove = (key, e) => {
    if (!canUsePointerEffects()) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const offsetX = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 7;
    const offsetY = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 7;
    setMagneticOffset((prev) => ({
      ...prev,
      [key]: { x: offsetX, y: offsetY },
    }));
  };

  const handleButtonMouseLeave = (key) => {
    setMagneticOffset((prev) => ({
      ...prev,
      [key]: { x: 0, y: 0 },
    }));
  };

  const handleOpen = () => {
    const rect = cardRef.current
      ? cardRef.current.getBoundingClientRect()
      : null;
    onOpenDetails(project, rect);
  };

  const handleCardKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleOpen();
    }
  };

  return (
    <div style={{ perspective: "1100px" }} className="h-full">
      <article
        ref={cardRef}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${project.title}`}
        onClick={handleOpen}
        onKeyDown={handleCardKeyDown}
        onMouseMove={handleCardMouseMove}
        onMouseEnter={handleCardMouseEnter}
        onMouseLeave={handleCardMouseLeave}
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${
            isHovered ? 1.015 : 1
          })`,
          transformStyle: "preserve-3d",
        }}
        className={`group relative h-full rounded-2xl bg-[#FFF9F2]/90 border border-[#FF8066]/35 ${project.borderHover} transition-all duration-300 ease-out hover:-translate-y-1.5 backdrop-blur-md flex flex-col justify-between overflow-hidden shadow-xl shadow-[#D94F30]/10 hover:shadow-2xl hover:shadow-[#D94F30]/20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D94F30]`}
      >
        {/* Top Gradient Accent Strip */}
        <div
          className={`h-1 w-full bg-gradient-to-r ${project.accentGradient} opacity-80 group-hover:opacity-100 transition-opacity`}
        />

        <div>
          {/* Visual Preview Area (Real Image OR Custom Theme CSS Artwork) */}
          <div className="relative h-52 w-full overflow-hidden border-b border-[#FF8066]/25 bg-[#FFF5E9]">
            {!imgError && project.image ? (
              <img
                src={project.image}
                alt={project.title}
                onError={() => setImgError(true)}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
              />
            ) : (
              <div className="w-full h-full group-hover:scale-105 transition-transform duration-500 ease-out">
                <CustomProjectArtwork
                  themeKey={project.themeKey}
                  title={project.title}
                />
              </div>
            )}

            {/* Animated "View Project" Overlay */}
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#2B110B]/70 via-[#2B110B]/20 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
              <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFF5E9] text-[#D94F30] text-xs font-mono font-bold shadow-lg shadow-[#2B110B]/25 translate-y-3 group-hover:translate-y-0 group-focus-visible:translate-y-0 transition-transform duration-300">
                <span>View Project</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>

            {/* Floating Project Number Badge */}
            <span className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-md bg-[#FFF5E9]/90 border border-[#FF8066]/45 text-[11px] font-mono font-bold text-[#D94F30] backdrop-blur-md">
              #{project.number}
            </span>
          </div>

          {/* Project Content */}
          <div className="p-6">
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono border mb-3 ${project.badgeStyle}`}
            >
              {project.subtitle}
            </span>

            <h3 className="text-2xl font-extrabold text-[#2B110B] group-hover:text-[#D94F30] transition-colors mb-2">
              {project.title}
            </h3>

            <p className="text-sm text-[#6E3224] leading-relaxed mb-5">
              {project.description}
            </p>

            {/* Technologies Used Pills */}
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF5E9] border border-[#FF8066]/35 text-xs font-mono text-[#2B110B]"
                >
                  <Code2 className="w-3 h-3 text-[#D94F30]" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Card Footer: GitHub & Live Demo Action Buttons */}
        <div
          className="px-6 pb-6 pt-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="pt-4 border-t border-[#FF8066]/25 flex items-center gap-3">
            {/* GitHub Repository Button */}
            {hasGithub ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={(e) => handleButtonMouseMove("github", e)}
                onMouseLeave={() => handleButtonMouseLeave("github")}
                style={{
                  transform: `translate3d(${magneticOffset.github.x}px, ${magneticOffset.github.y}px, 0)`,
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-[#FFF5E9] hover:bg-[#FF8066]/15 text-[#2B110B] hover:text-[#D94F30] border border-[#FF8066]/45 hover:border-[#D94F30] transition-all duration-200"
              >
                <GitHubIcon />
                <span>GitHub Code</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={(e) => handlePlaceholderClick(e, "GitHub")}
                onMouseMove={(e) => handleButtonMouseMove("github", e)}
                onMouseLeave={() => handleButtonMouseLeave("github")}
                style={{
                  transform: `translate3d(${magneticOffset.github.x}px, ${magneticOffset.github.y}px, 0)`,
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-[#FFF5E9] text-[#6E3224] hover:text-[#D94F30] border border-[#FF8066]/35 hover:border-[#D94F30]/50 transition-all duration-200 cursor-pointer"
              >
                <GitHubIcon />
                <span>GitHub</span>
              </button>
            )}

            {/* Live Demo Button */}
            {hasLive ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseMove={(e) => handleButtonMouseMove("live", e)}
                onMouseLeave={() => handleButtonMouseLeave("live")}
                style={{
                  transform: `translate3d(${magneticOffset.live.x}px, ${magneticOffset.live.y}px, 0)`,
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-gradient-to-r from-[#D94F30] to-[#FF8066] text-[#FFF5E9] hover:opacity-95 transition-all duration-200 shadow-md shadow-[#D94F30]/20"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={(e) => handlePlaceholderClick(e, "Live Demo")}
                onMouseMove={(e) => handleButtonMouseMove("live", e)}
                onMouseLeave={() => handleButtonMouseLeave("live")}
                style={{
                  transform: `translate3d(${magneticOffset.live.x}px, ${magneticOffset.live.y}px, 0)`,
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-gradient-to-r from-[#D94F30]/90 to-[#FF8066]/90 hover:from-[#D94F30] hover:to-[#FF8066] text-[#FFF5E9] transition-all duration-200 cursor-pointer"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Helper Notice if user clicks a placeholder link before adding URL */}
          {linkNotice && (
            <p className="mt-2.5 text-[11px] font-mono text-center text-[#D94F30] bg-[#FF8066]/15 border border-[#D94F30]/35 rounded-lg py-1 px-2">
              {linkNotice}
            </p>
          )}
        </div>
      </article>
    </div>
  );
}

const techFilters = [
  "All",
  ...new Set(projectsData.flatMap((project) => project.technologies)),
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [sourceRect, setSourceRect] = useState(null);

  const filteredProjects =
    activeFilter === "All"
      ? projectsData
      : projectsData.filter((project) =>
          project.technologies.includes(activeFilter)
        );

  const handleOpenDetails = (project, rect) => {
    setSourceRect(rect);
    setSelectedProject(project);
  };

  const handleCloseDetails = () => {
    setSelectedProject(null);
    setSourceRect(null);
  };

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#FFF5E9] border-t border-[#FF8066]/25 overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#FF8066]/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#D94F30]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF8066]/15 border border-[#FF8066]/45 text-[#D94F30] text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D94F30]" />
            <span>Featured Work</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2B110B]">
            Selected{" "}
            <span className="bg-gradient-to-r from-[#D94F30] via-[#FF8066] to-[#D94F30] bg-clip-text text-transparent">
              Projects Showcase
            </span>
          </h2>

          <p className="mt-4 text-[#6E3224] text-sm sm:text-base max-w-2xl">
            A curated collection of interactive applications—click any project card to explore its full story, features, and architecture.
          </p>
        </div>

        {/* Technology Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {techFilters.map((tech) => {
            const isActive = activeFilter === tech;
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setActiveFilter(tech)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer border ${
                  isActive
                    ? "bg-gradient-to-r from-[#D94F30] to-[#FF8066] text-[#FFF5E9] border-transparent shadow-md shadow-[#D94F30]/20"
                    : "bg-[#FFF9F2] text-[#6E3224] border-[#FF8066]/35 hover:text-[#D94F30] hover:border-[#D94F30]/50"
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>

        {/* Responsive Grid for Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={handleOpenDetails}
            />
          ))}
        </div>
      </div>

      {/* Cinematic Project Details Modal */}
      {selectedProject && (
        <ProjectDetailsModal
          project={selectedProject}
          sourceRect={sourceRect}
          projects={filteredProjects}
          onSelectProject={(nextProject) => setSelectedProject(nextProject)}
          onClose={handleCloseDetails}
        />
      )}
    </section>
  );
}

export default Projects;

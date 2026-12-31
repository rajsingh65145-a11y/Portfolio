import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import {
  X,
  ExternalLink,
  Code2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Target,
  Wrench,
  Lightbulb,
  Sparkles,
} from "lucide-react";
import { CustomProjectArtwork } from "./ProjectArtwork";

function GitHubIcon() {
  return (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

/**
 * Cinematic, FLIP-inspired Project Details Modal with GSAP animations,
 * keyboard navigation, and Warm Ivory / Soft Coral / Burnt Orange styling.
 */
function ProjectDetailsModal({
  project,
  sourceRect,
  projects,
  onSelectProject,
  onClose,
}) {
  const backdropRef = useRef(null);
  const dialogRef = useRef(null);
  const previewRef = useRef(null);
  const contentRef = useRef(null);
  const isClosingRef = useRef(false);
  const [failedImageId, setFailedImageId] = useState(null);
  const imgError = failedImageId === project.id;

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const prevProject =
    projects[(currentIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const hasGithub = Boolean(
    project.githubUrl && project.githubUrl.trim() !== "" && project.githubUrl !== "#"
  );
  const hasLive = Boolean(
    project.liveUrl && project.liveUrl.trim() !== "" && project.liveUrl !== "#"
  );

  // Scroll to top when navigating between projects
  useEffect(() => {
    if (dialogRef.current) {
      dialogRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [project.id]);

  // Animate closing back toward the originating card rect (or clean fade)
  const handleClose = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    if (prefersReducedMotion || !dialogRef.current || !backdropRef.current) {
      onClose();
      return;
    }

    const dialog = dialogRef.current;
    const backdrop = backdropRef.current;
    const targetRect = dialog.getBoundingClientRect();

    let deltaX = 0;
    let deltaY = 0;
    let scaleX = 0.92;
    let scaleY = 0.92;

    if (sourceRect) {
      deltaX =
        sourceRect.left +
        sourceRect.width / 2 -
        (targetRect.left + targetRect.width / 2);
      deltaY =
        sourceRect.top +
        sourceRect.height / 2 -
        (targetRect.top + targetRect.height / 2);
      scaleX = Math.max(0.35, Math.min(1, sourceRect.width / targetRect.width));
      scaleY = Math.max(0.35, Math.min(1, sourceRect.height / targetRect.height));
    }

    const tl = gsap.timeline({
      onComplete: () => {
        onClose();
      },
    });

    tl.to(
      dialog,
      {
        x: deltaX,
        y: deltaY,
        scaleX,
        scaleY,
        opacity: 0,
        duration: 0.32,
        ease: "power3.in",
      },
      0
    ).to(
      backdrop,
      {
        opacity: 0,
        duration: 0.28,
        ease: "power2.in",
      },
      0.04
    );
  }, [onClose, prefersReducedMotion, sourceRect]);

  // Lock body scroll & listen for Escape / Arrow keys
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      } else if (e.key === "ArrowLeft") {
        onSelectProject(prevProject);
      } else if (e.key === "ArrowRight") {
        onSelectProject(nextProject);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleClose, nextProject, onSelectProject, prevProject]);

  // Opening FLIP-style expansion + staggered content reveal
  useEffect(() => {
    if (prefersReducedMotion || !dialogRef.current || !backdropRef.current) return;

    const dialog = dialogRef.current;
    const backdrop = backdropRef.current;
    const targetRect = dialog.getBoundingClientRect();

    let startX = 0;
    let startY = 24;
    let startScaleX = 0.92;
    let startScaleY = 0.92;

    if (sourceRect) {
      startX =
        sourceRect.left +
        sourceRect.width / 2 -
        (targetRect.left + targetRect.width / 2);
      startY =
        sourceRect.top +
        sourceRect.height / 2 -
        (targetRect.top + targetRect.height / 2);
      startScaleX = Math.max(
        0.35,
        Math.min(1, sourceRect.width / targetRect.width)
      );
      startScaleY = Math.max(
        0.35,
        Math.min(1, sourceRect.height / targetRect.height)
      );
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        backdrop,
        { opacity: 0 },
        { opacity: 1, duration: 0.35, ease: "power2.out" }
      );

      gsap.fromTo(
        dialog,
        {
          x: startX,
          y: startY,
          scaleX: startScaleX,
          scaleY: startScaleY,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          duration: 0.45,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      if (previewRef.current) {
        gsap.fromTo(
          previewRef.current,
          { scale: 1.06, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            delay: 0.12,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }

      if (contentRef.current) {
        const sections = contentRef.current.querySelectorAll(".modal-stagger");
        const tags = contentRef.current.querySelectorAll(".modal-tech-tag");

        gsap.fromTo(
          sections,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.06,
            delay: 0.15,
            ease: "power2.out",
            clearProps: "transform",
          }
        );

        gsap.fromTo(
          tags,
          { y: 10, opacity: 0, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.35,
            stagger: 0.05,
            delay: 0.28,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      }
    });

    return () => ctx.revert();
    // Only run FLIP expansion on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Subtle content transition when switching between projects inside the modal
  useEffect(() => {
    if (prefersReducedMotion || !contentRef.current) return;
    const ctx = gsap.context(() => {
      const sections = contentRef.current.querySelectorAll(".modal-stagger");
      const tags = contentRef.current.querySelectorAll(".modal-tech-tag");

      gsap.fromTo(
        sections,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          stagger: 0.045,
          ease: "power2.out",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        tags,
        { y: 8, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.3,
          stagger: 0.04,
          delay: 0.1,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    });
    return () => ctx.revert();
  }, [project.id, prefersReducedMotion]);

  const details = project.details || {};

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
    >
      {/* Dimmed + Blurred Backdrop */}
      <div
        ref={backdropRef}
        onClick={handleClose}
        className="absolute inset-0 bg-[#343A46]/50 backdrop-blur-md"
      />

      {/* Expanded Project Details Container */}
      <div
        ref={dialogRef}
        className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto overflow-x-hidden rounded-3xl bg-[#F5F5F5] border border-[#D9DDE5] shadow-2xl shadow-[#343A46]/25"
      >
        {/* Top Accent Strip */}
        <div
          className={`h-1.5 w-full bg-gradient-to-r ${project.accentGradient}`}
        />

        {/* Sticky Top Bar with Project Badge & Close Button */}
        <div className="sticky top-0 z-30 flex items-center justify-between px-5 sm:px-8 py-4 bg-[#F5F5F5]/90 backdrop-blur-md border-b border-[#D9DDE5]">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded-lg bg-[#D9DDE5]/60 border border-[#A78BFA]/45 text-xs font-mono font-bold text-[#343A46]">
              #{project.number}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-mono border ${project.badgeStyle}`}
            >
              {project.subtitle}
            </span>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close project details"
            className="p-2 rounded-xl bg-[#D9DDE5]/60 border border-[#D9DDE5] text-[#343A46] hover:bg-[#343A46] hover:text-[#F5F5F5] hover:border-[#343A46] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Main Content */}
        <div ref={contentRef} className="p-5 sm:p-8 space-y-8">
          {/* Header & Preview */}
          <div className="space-y-5">
            <div className="modal-stagger">
              <h3
                id="modal-project-title"
                className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#343A46]"
              >
                {project.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#343A46]/80 leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Project Preview Image / Artwork */}
            <div
              ref={previewRef}
              className="modal-stagger relative h-56 sm:h-72 lg:h-80 w-full rounded-2xl overflow-hidden border border-[#D9DDE5] bg-[#D9DDE5]/40 shadow-lg shadow-[#343A46]/10"
            >
              {!imgError && project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  onError={() => setFailedImageId(project.id)}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <CustomProjectArtwork
                  themeKey={project.themeKey}
                  title={project.title}
                />
              )}
            </div>
          </div>

          {/* Action Buttons (Live Demo & GitHub) */}
          {(hasLive || hasGithub) && (
            <div className="modal-stagger flex flex-wrap items-center gap-3">
              {hasLive && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-mono font-semibold bg-[#343A46] text-[#F5F5F5] hover:bg-[#A78BFA] hover:text-[#343A46] transition-all shadow-md shadow-[#343A46]/20 hover:-translate-y-0.5"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              {hasGithub && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-mono font-semibold bg-[#D9DDE5]/60 hover:bg-[#A78BFA]/20 text-[#343A46] border border-[#D9DDE5] hover:border-[#A78BFA] transition-all hover:-translate-y-0.5"
                >
                  <GitHubIcon />
                  <span>GitHub Repository</span>
                </a>
              )}
            </div>
          )}

          {/* Overview & Problem It Solves */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="modal-stagger p-5 rounded-2xl bg-[#D9DDE5]/45 border border-[#D9DDE5]">
              <div className="flex items-center gap-2 text-[#343A46] font-mono text-xs uppercase tracking-wider mb-2.5">
                <Sparkles className="w-4 h-4 text-[#A78BFA]" />
                <span>Project Overview</span>
              </div>
              <p className="text-sm text-[#343A46]/80 leading-relaxed">
                {details.overview || project.description}
              </p>
            </div>

            <div className="modal-stagger p-5 rounded-2xl bg-[#D9DDE5]/45 border border-[#D9DDE5]">
              <div className="flex items-center gap-2 text-[#343A46] font-mono text-xs uppercase tracking-wider mb-2.5">
                <Target className="w-4 h-4 text-[#A78BFA]" />
                <span>Problem It Solves</span>
              </div>
              <p className="text-sm text-[#343A46]/80 leading-relaxed">
                {details.problem}
              </p>
            </div>
          </div>

          {/* Key Features */}
          {details.features && details.features.length > 0 && (
            <div className="modal-stagger p-5 sm:p-6 rounded-2xl bg-[#D9DDE5]/45 border border-[#D9DDE5]">
              <div className="flex items-center gap-2 text-[#343A46] font-mono text-xs uppercase tracking-wider mb-4">
                <Layers className="w-4 h-4 text-[#A78BFA]" />
                <span>Key Features</span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {details.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-[#343A46]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#A78BFA] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Technologies Used */}
          <div className="modal-stagger">
            <p className="text-xs font-mono uppercase tracking-wider text-[#343A46] mb-3">
              Technologies Used
            </p>
            <div className="flex flex-wrap gap-2.5">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="modal-tech-tag inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#D9DDE5]/50 border border-[#D9DDE5] text-xs font-mono text-[#343A46] hover:border-[#A78BFA] hover:-translate-y-0.5 transition-all cursor-default"
                >
                  <Code2 className="w-3.5 h-3.5 text-[#A78BFA]" />
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* My Role & Challenges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="modal-stagger p-5 rounded-2xl bg-[#D9DDE5]/45 border border-[#D9DDE5]">
              <div className="flex items-center gap-2 text-[#343A46] font-mono text-xs uppercase tracking-wider mb-2.5">
                <Wrench className="w-4 h-4 text-[#A78BFA]" />
                <span>My Role / Implementation</span>
              </div>
              <p className="text-sm text-[#343A46]/80 leading-relaxed">
                {details.role}
              </p>
            </div>

            <div className="modal-stagger p-5 rounded-2xl bg-[#D9DDE5]/45 border border-[#D9DDE5]">
              <div className="flex items-center gap-2 text-[#343A46] font-mono text-xs uppercase tracking-wider mb-2.5">
                <Lightbulb className="w-4 h-4 text-[#A78BFA]" />
                <span>Challenges &amp; Solutions</span>
              </div>
              <p className="text-sm text-[#343A46]/80 leading-relaxed">
                {details.challenges}
              </p>
            </div>
          </div>

          {/* Previous / Next Project Navigation */}
          <div className="modal-stagger pt-5 border-t border-[#D9DDE5] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-[#D9DDE5]/50 border border-[#D9DDE5] hover:border-[#A78BFA] text-left transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-[#A78BFA] group-hover:-translate-x-0.5 transition-transform shrink-0" />
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#343A46]/70">
                  Previous Project
                </p>
                <p className="text-sm font-bold text-[#343A46] group-hover:text-[#A78BFA] transition-colors">
                  {prevProject.title}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group flex items-center justify-between sm:justify-end gap-3 px-4 py-3 rounded-xl bg-[#D9DDE5]/50 border border-[#D9DDE5] hover:border-[#A78BFA] text-right transition-all cursor-pointer"
            >
              <div>
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#343A46]/70">
                  Next Project
                </p>
                <p className="text-sm font-bold text-[#343A46] group-hover:text-[#A78BFA] transition-colors">
                  {nextProject.title}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-[#A78BFA] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectDetailsModal;

import { Code2, Compass, Layers, Rocket, Sparkles, Terminal } from "lucide-react";
import { personalInfo } from "../data/personalInfo";

function About() {
  const journeyCards = [
    {
      icon: Code2,
      title: "Frontend Foundations",
      text: "Started with HTML, CSS, and JavaScript—focusing on clean layouts, responsive design, and interactive browser logic.",
    },
    {
      icon: Layers,
      title: "React & Modern UI",
      text: "Built modular, reusable component architectures with React and Tailwind CSS to create fast, scalable user interfaces.",
    },
    {
      icon: Rocket,
      title: "3D Web & Node.js Journey",
      text: "Currently exploring immersive Three.js experiences on the frontend while learning Node.js to grow into a full-stack developer.",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#FFF5E9] border-t border-[#FF8066]/25 overflow-hidden"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#FF8066]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#D94F30]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FF8066]/15 border border-[#FF8066]/45 text-[#D94F30] text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D94F30]" />
            <span>{personalInfo.about.subtitle}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2B110B] max-w-2xl">
            About{" "}
            <span className="bg-gradient-to-r from-[#D94F30] via-[#FF8066] to-[#D94F30] bg-clip-text text-transparent">
              Me & My Craft
            </span>
          </h2>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Futuristic Developer Identity Terminal Card (5 Cols) */}
          <div className="lg:col-span-5 bg-[#FFF9F2]/90 border border-[#FF8066]/35 hover:border-[#D94F30]/60 rounded-2xl p-6 sm:p-8 backdrop-blur-md shadow-2xl shadow-[#D94F30]/10 transition-colors">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#FF8066]/25">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#D94F30]" />
                <span className="w-3 h-3 rounded-full bg-[#FF8066]" />
                <span className="w-3 h-3 rounded-full bg-[#FF8066]/40" />
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#6E3224]">
                <Terminal className="w-3.5 h-3.5 text-[#D94F30]" />
                <span>developer-profile.js</span>
              </div>
            </div>

            {/* Identity Highlights from personalInfo.js */}
            <div className="space-y-5">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#D94F30] mb-1">
                  // Developer Identity
                </p>
                <h3 className="text-2xl font-bold text-[#2B110B]">
                  {personalInfo.name}
                </h3>
                <p className="text-sm text-[#6E3224] mt-0.5">
                  {personalInfo.role}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-2">
                {personalInfo.about.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="p-3.5 rounded-xl bg-[#FFF5E9] border border-[#FF8066]/30 flex flex-col"
                  >
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#6E3224]">
                      {item.label}
                    </span>
                    <span className="text-sm font-semibold text-[#D94F30] mt-1">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Availability Status Box */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-[#D94F30]/10 to-[#FF8066]/15 border border-[#D94F30]/35 flex items-center gap-3">
                <Compass className="w-5 h-5 text-[#D94F30] shrink-0" />
                <p className="text-xs sm:text-sm text-[#2B110B] font-medium">
                  {personalInfo.availability}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Story Paragraphs & Learning Journey Cards (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#2B110B] mb-4 leading-snug">
                {personalInfo.about.heading}
              </h3>

              <div className="space-y-4 text-[#6E3224] text-sm sm:text-base leading-relaxed">
                {personalInfo.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* 3 Visual Storytelling Journey Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {journeyCards.map((card) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={card.title}
                    className="group p-5 rounded-2xl bg-[#FFF9F2]/90 border border-[#FF8066]/35 hover:border-[#D94F30]/60 transition-all duration-300 hover:-translate-y-1 shadow-sm shadow-[#D94F30]/5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#FF8066]/15 border border-[#FF8066]/45 flex items-center justify-center text-[#D94F30] mb-3 group-hover:bg-[#D94F30] group-hover:text-[#FFF5E9] transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-[#2B110B] mb-1.5">
                      {card.title}
                    </h4>
                    <p className="text-xs text-[#6E3224] leading-relaxed">
                      {card.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
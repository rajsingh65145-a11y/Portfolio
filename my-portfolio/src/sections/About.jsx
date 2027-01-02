import { Code2, Compass, Layers, Rocket, Sparkles, Terminal } from "lucide-react";
import { personalInfo } from "../data/personalInfo";

function About() {
  const journeyCards = [
    {
      icon: Code2,
      title: "01. Frontend Development",
      text: "Started with HTML, CSS and JavaScript and progressed into React and TypeScript. I enjoy creating responsive interfaces, reusable components and interactive user experiences with modern frontend technologies.",
    },
    {
      icon: Layers,
      title: "02. Backend & Database Development",
      text: "Exploring the backend side of web development with Node.js and Express.js. Working with databases like MongoDB and PostgreSQL, along with Redis, to understand API development, data management and backend architecture.",
    },
    {
      icon: Rocket,
      title: "03. Creative Web & Continuous Learning",
      text: "Beyond traditional web development, I enjoy experimenting with Three.js, interactive animations and immersive 3D web experiences. My goal is to continuously improve my development skills and build scalable, meaningful real-world applications.",
    },
  ];

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-[#B9C6B0] border-t border-[#41644A]/20 overflow-hidden"
    >
      {/* Background Subtle Ambient Glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#E4EBDD]/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-[#41644A]/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E4EBDD] border border-[#41644A]/30 text-[#26352A] text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#41644A]" />
            <span>{personalInfo.about.subtitle}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#26352A] max-w-2xl">
            About{" "}
            <span className="text-[#41644A]">
              Me & My Craft
            </span>
          </h2>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* LEFT COLUMN: Futuristic Developer Identity Terminal Card (5 Cols) */}
          <div className="lg:col-span-5 bg-[#E4EBDD] border border-[#41644A]/25 hover:border-[#41644A] rounded-2xl p-6 sm:p-8 shadow-md shadow-[#26352A]/10 transition-colors">
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#41644A]/20">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#41644A]" />
                <span className="w-3 h-3 rounded-full bg-[#B9C6B0]" />
                <span className="w-3 h-3 rounded-full bg-[#26352A]/30" />
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#26352A]/80">
                <Terminal className="w-3.5 h-3.5 text-[#41644A]" />
                <span>developer-profile.js</span>
              </div>
            </div>

            {/* Identity Highlights from personalInfo.js */}
            <div className="space-y-5">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#41644A] mb-1">
                  // Developer Identity
                </p>
                <h3 className="text-2xl font-bold text-[#26352A]">
                  {personalInfo.name}
                </h3>
                <p className="text-sm text-[#26352A]/80 mt-0.5">
                  {personalInfo.about.role}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-2">
                {personalInfo.about.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="p-3.5 rounded-xl bg-[#B9C6B0]/35 border border-[#41644A]/20 flex flex-col"
                  >
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#26352A]/75">
                      {item.label}
                    </span>
                    <span className="text-sm font-semibold text-[#41644A] mt-1">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Availability Status Box */}
              <div className="p-4 rounded-xl bg-[#41644A] border border-[#41644A] flex items-center gap-3">
                <Compass className="w-5 h-5 text-[#E4EBDD] shrink-0" />
                <p className="text-xs sm:text-sm text-[#E4EBDD] font-medium">
                  {personalInfo.about.availability}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Story Paragraphs & Learning Journey Cards (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#26352A] mb-4 leading-snug">
                {personalInfo.about.heading}
              </h3>

              <div className="space-y-4 text-[#26352A]/85 text-sm sm:text-base leading-relaxed">
                {personalInfo.about.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* 3 Visual Storytelling Journey Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1 items-stretch">
              {journeyCards.map((card) => {
                const IconComponent = card.icon;
                return (
                  <div
                    key={card.title}
                    className="group h-full flex flex-col p-4 rounded-2xl bg-[#E4EBDD] border border-[#41644A]/20 hover:border-[#41644A] transition-all duration-300 hover:-translate-y-1 shadow-sm shadow-[#26352A]/10"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#B9C6B0]/45 border border-[#41644A]/25 flex items-center justify-center text-[#41644A] mb-2.5 shrink-0 group-hover:bg-[#41644A] group-hover:text-[#E4EBDD] group-hover:border-[#41644A] transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-[#26352A] mb-1.5 sm:min-h-[3rem] leading-snug">
                      {card.title}
                    </h4>
                    <p className="text-xs text-[#26352A]/80 leading-relaxed flex-1">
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
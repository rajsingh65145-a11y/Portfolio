import { useState } from "react";
import { Code2, Cpu, Sparkles, UserCheck } from "lucide-react";
import { personalInfo } from "../data/personalInfo";

function ProfileFrame() {
  // Agar public/images/profile.jpg nahi milti, toh imageError true ho jayega aur graceful fallback dikhega
  const [imageError, setImageError] = useState(false);

  // Mouse-responsive 3D tilt state
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left; // Element ke andar X position
    const y = event.clientY - rect.top; // Element ke andar Y position
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Max 12 degree tilt calculate karna
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;

    setTilt({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    // Mouse hatane par frame smoothly wapas seedha ho jaye
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      className="relative flex items-center justify-center select-none py-6"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1000px" }}
    >
      {/* Interactive 3D Tilt Container */}
      <div
        className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 flex items-center justify-center transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* 1. Ambient Forest Green & Soft Mint Back Glow */}
        <div className="absolute inset-6 rounded-full bg-[#E4EBDD]/45 blur-2xl pointer-events-none" />

        {/* 2. Outer Animated Dashed Cyber Ring */}
        <div
          className="absolute inset-0 rounded-full border border-dashed border-[#41644A]/45 animate-spin pointer-events-none"
          style={{ animationDuration: "24s" }}
        />

        {/* 3. Middle Counter-Rotating Accent Ring */}
        <div
          className="absolute inset-4 rounded-full border border-[#E4EBDD]/70 border-t-[#41644A] border-b-[#26352A]/50 animate-spin pointer-events-none"
          style={{ animationDuration: "16s", animationDirection: "reverse" }}
        />

        {/* 4. Inner Glowing Frame Border */}
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full p-1.5 bg-[#41644A] shadow-lg shadow-[#26352A]/15">
          <div className="w-full h-full rounded-full overflow-hidden bg-[#E4EBDD] relative flex items-center justify-center border-2 border-[#E4EBDD]">
            {!imageError ? (
              <img
                src={personalInfo.profileImage}
                alt={personalInfo.name}
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
              />
            ) : (
              /* Graceful Fallback agar public/images/profile.jpg abhi nahi mili */
              <div className="flex flex-col items-center justify-center text-center p-6 bg-[#E4EBDD] w-full h-full">
                <div className="w-16 h-16 rounded-2xl bg-[#B9C6B0]/50 border border-[#41644A]/35 flex items-center justify-center mb-3 text-[#41644A]">
                  <UserCheck className="w-8 h-8" />
                </div>
                <span className="text-sm font-bold text-[#26352A] tracking-wide">
                  {personalInfo.name}
                </span>
                <span className="text-[11px] font-mono text-[#41644A] mt-1">
                  Add photo at:
                </span>
                <code className="text-[10px] font-mono text-[#26352A] bg-[#B9C6B0]/40 px-2 py-0.5 rounded border border-[#41644A]/25 mt-1">
                  public/images/profile.jpg
                </code>
              </div>
            )}

            {/* Subtle inner vignette overlay for cinematic blend */}
            <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-[#26352A]/15 pointer-events-none" />
          </div>
        </div>

        {/* 5. Floating 3D Depth Tech Badges Around Portrait */}
        <div
          className="absolute -top-2 right-4 sm:right-6 px-3 py-1.5 rounded-xl bg-[#E4EBDD]/95 border border-[#41644A]/30 text-xs font-mono text-[#26352A] flex items-center gap-1.5 shadow-md shadow-[#26352A]/10 backdrop-blur-md"
          style={{ transform: "translateZ(35px)" }}
        >
          <Code2 className="w-3.5 h-3.5 text-[#41644A]" />
          <span>React Dev</span>
        </div>

        <div
          className="absolute bottom-8 -left-2 sm:left-0 px-3 py-1.5 rounded-xl bg-[#E4EBDD]/95 border border-[#41644A]/30 text-xs font-mono text-[#26352A] flex items-center gap-1.5 shadow-md shadow-[#26352A]/10 backdrop-blur-md"
          style={{ transform: "translateZ(40px)" }}
        >
          <Cpu className="w-3.5 h-3.5 text-[#41644A]" />
          <span>3D Web UI</span>
        </div>

        {/* 6. Bottom Status Pill */}
        <div
          className="absolute -bottom-3 px-4 py-1.5 rounded-full bg-[#E4EBDD]/95 border border-[#41644A]/40 text-xs font-medium text-[#26352A] flex items-center gap-2 shadow-md shadow-[#26352A]/15 backdrop-blur-md"
          style={{ transform: "translateZ(45px)" }}
        >
          <span className="w-2 h-2 rounded-full bg-[#41644A] animate-ping" />
          <span className="w-2 h-2 rounded-full bg-[#41644A] -ml-4" />
          <span className="text-[11px] font-mono tracking-wide text-[#26352A]">
            Open to Work
          </span>
          <Sparkles className="w-3 h-3 text-[#41644A]" />
        </div>
      </div>
    </div>
  );
}

export default ProfileFrame;
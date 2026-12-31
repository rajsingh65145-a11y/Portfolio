// Centralized Projects Data File
// Yahan se aap bina kisi React component ko chhede apne projects ka:
// Title, Description, Technologies, Screenshot Path, GitHub Link, aur Live Demo Link update kar sakte hain.

export const projectsData = [
  {
    id: "chronos",
    number: "01",
    title: "CHRONOS",
    subtitle: "Futuristic Time & Temporal Interface",
    themeKey: "chronos",
    // Editable placeholder description (Aap yahan apne project ki exact details likh sakte hain)
    description:
      "A futuristic, time-inspired web application crafted with a sleek dark interface, precision visual indicators, and smooth interactive controls.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    // Jab aap screenshot dalein, toh public/images/projects/chronos.jpg naam se rakhein
    image: "/images/projects/chronos.jpg",
    // Jab aapke paas links hon, toh "" ke andar apna real URL paste kar dein (e.g. "https://github.com/...")
    githubUrl: "https://github.com/rajsingh65145-a11y/CHRONOS",
    liveUrl: "https://chronos-hazel-nine.vercel.app/",
    accentGradient: "from-[#D94F30] via-[#FF8066] to-[#FFF5E9]",
    borderHover: "hover:border-[#D94F30]/60",
    badgeStyle: "bg-[#FF8066]/15 text-[#D94F30] border-[#FF8066]/45",
    details: {
      overview:
        "CHRONOS is a futuristic, time-inspired web application built around precision visual indicators, responsive controls, and a cohesive interface aesthetic.",
      problem:
        "Standard time and utility interfaces often feel cluttered or purely functional. CHRONOS explores how temporal tools can feel engaging, clear, and visually expressive.",
      features: [
        "Precision time-inspired visual readout and status indicators",
        "Responsive layout adapted for desktop, tablet, and mobile screens",
        "Modular React component structure for clean state updates",
        "Interactive controls styled with Tailwind CSS utility patterns",
      ],
      role:
        "Designed and built the frontend interface using React, JavaScript, and Tailwind CSS, focusing on visual hierarchy and smooth user interactions.",
      challenges:
        "Balancing expressive futuristic visuals with clear readability across screen sizes; solved by structuring clean spacing and high-contrast visual indicators.",
    },
  },
  {
    id: "f1-hub",
    number: "02",
    title: "F1-Hub",
    subtitle: "Motorsport Inspired Web Experience",
    themeKey: "f1",
    description:
      "A high-octane, motorsport-themed platform designed with racing telemetry aesthetics, bold typography, and fast responsive navigation.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    image: "/images/projects/f1-hub.jpg",
    githubUrl: "https://github.com/rajsingh65145-a11y/F1-race-hub",
    liveUrl: "https://f1-race-hub-f1-hub-ho8h.vercel.app/",
    accentGradient: "from-[#D94F30] via-[#FF8066] to-[#FFF5E9]",
    borderHover: "hover:border-[#D94F30]/60",
    badgeStyle: "bg-[#FF8066]/15 text-[#D94F30] border-[#FF8066]/45",
    details: {
      overview:
        "F1-Hub is a motorsport-inspired web experience that brings racing telemetry aesthetics, bold typography, and structured navigation together in a fast React application.",
      problem:
        "Motorsport fans often navigate dense, slow, or fragmented pages. F1-Hub focuses on presenting racing-themed content in a crisp, responsive, and scannable layout.",
      features: [
        "Motorsport-inspired visual design with bold typographic hierarchy",
        "Fast, responsive navigation across sections and viewports",
        "Reusable React UI cards for presenting racing-themed information",
        "Consistent Tailwind CSS styling tuned for clarity and speed",
      ],
      role:
        "Developed the complete frontend experience in React, JavaScript, and Tailwind CSS, from layout composition to responsive navigation.",
      challenges:
        "Maintaining visual energy without overwhelming the user; addressed by pairing strong accent highlights with structured card grids.",
    },
  },
  {
    id: "ctet-quiz",
    number: "03",
    title: "CTET Quiz",
    subtitle: "Clean Educational Practice Platform",
    themeKey: "ctet",
    description:
      "A structured, distraction-free educational quiz interface designed to make exam practice intuitive, readable, and accessible across devices.",
    technologies: ["React", "JavaScript", "CSS3"],
    image: "/images/projects/ctet-quiz.jpg",
    githubUrl: "https://github.com/rajsingh65145-a11y/Ctet-Quiz",
    liveUrl: "https://ctet-quiz-f8rk.vercel.app/",
    accentGradient: "from-[#FF8066] via-[#D94F30] to-[#FFF5E9]",
    borderHover: "hover:border-[#D94F30]/60",
    badgeStyle: "bg-[#FF8066]/15 text-[#D94F30] border-[#FF8066]/45",
    details: {
      overview:
        "CTET Quiz is a focused educational practice platform created to help learners practice exam questions in a clean, distraction-free web environment.",
      problem:
        "Many online exam practice tools are cluttered with ads or confusing layouts that break concentration during study sessions.",
      features: [
        "Distraction-free question and option layout for focused reading",
        "Interactive question progression and clear selection states",
        "Responsive CSS3 styling for comfortable practice on mobile and desktop",
        "Component-driven React flow for predictable quiz state handling",
      ],
      role:
        "Built the quiz interface and interactive question flow using React, JavaScript, and CSS3 with an emphasis on readability and accessibility.",
      challenges:
        "Ensuring long-form questions and multiple-choice options remain comfortable to read on small screens; solved with clean spacing and responsive typography.",
    },
  },
  {
    id: "quiz-competition",
    number: "04",
    title: "Quiz Competition",
    subtitle: "Interactive Challenge & Scoreboard System",
    themeKey: "competition",
    description:
      "An engaging competition-oriented quiz experience featuring dynamic question states, interactive feedback, and an energetic visual layout.",
    technologies: ["JavaScript", "React", "Tailwind CSS"],
    image: "/images/projects/quiz-competition.jpg",
    githubUrl: "https://github.com/rajsingh65145-a11y/Quiz-competition",
    liveUrl: "https://quiz-competition-mocha.vercel.app/",
    accentGradient: "from-[#D94F30] via-[#FF8066] to-[#D94F30]",
    borderHover: "hover:border-[#D94F30]/60",
    badgeStyle: "bg-[#FF8066]/15 text-[#D94F30] border-[#FF8066]/45",
    details: {
      overview:
        "Quiz Competition is an interactive challenge and scoreboard web application designed to make competitive trivia and quiz sessions engaging and responsive.",
      problem:
        "Static quiz forms lack the immediate feedback and visual energy needed to keep participants engaged in a competitive format.",
      features: [
        "Dynamic question states with instant interactive feedback",
        "Scoreboard-oriented layout highlighting participant progress",
        "Responsive Tailwind CSS interface for desktop and mobile play",
        "Clean React state management for smooth transitions between questions",
      ],
      role:
        "Implemented the interactive quiz logic, dynamic feedback states, and responsive UI using JavaScript, React, and Tailwind CSS.",
      challenges:
        "Keeping state transitions crisp during rapid user interactions; resolved by organizing clear component state and predictable UI feedback.",
    },
  },
  {
    id: "productivity-dashboard",
    number: "05",
    title: "Productivity Dashboard",
    subtitle: "Workspace & Data Interface System",
    themeKey: "productivity",
    description:
      "A polished personal productivity and workflow dashboard combining clean data cards, organized task views, and a modern warm UI system.",
    technologies: ["React", "Tailwind CSS", "JavaScript"],
    image: "/images/projects/productivity-dashboard.jpg",
    githubUrl: "https://github.com/rajsingh65145-a11y/Productivity-Dashboard",
    liveUrl: "https://productivitydashboard-pi-livid.vercel.app/",
    accentGradient: "from-[#D94F30] via-[#FF8066] to-[#FFF5E9]",
    borderHover: "hover:border-[#D94F30]/60",
    badgeStyle: "bg-[#FF8066]/15 text-[#D94F30] border-[#FF8066]/45",
    details: {
      overview:
        "Productivity Dashboard is a personal workspace and data interface system that organizes tasks, focus workflows, and summary cards into a unified dashboard.",
      problem:
        "Managing daily tasks across scattered tools creates friction. A unified dashboard brings key workflow views together in one calm interface.",
      features: [
        "Organized task and workflow views in a modular grid",
        "Clean data summary cards for quick status scanning",
        "Responsive layout adapting smoothly from mobile to wide displays",
        "Consistent React + Tailwind CSS component architecture",
      ],
      role:
        "Designed and developed the dashboard layout, reusable data cards, and interactive workflow views using React, Tailwind CSS, and JavaScript.",
      challenges:
        "Presenting multiple workflow widgets without visual clutter; solved by using clear card boundaries, consistent padding, and restrained accents.",
    },
  },
  {
    id: "blogify",
    number: "06",
    title: "Blogify",
    subtitle: "Modern Publishing & Blogging Platform",
    themeKey: "blogify",
    description:
      "A sleek full-featured blogging platform built for creating, managing, and discovering articles with a clean editorial layout and responsive reading experience.",
    technologies: ["React", "JavaScript", "Tailwind CSS"],
    image: "/images/projects/blogify.jpg",
    githubUrl: "https://github.com/rajsingh65145-a11y/Portfolio",
    liveUrl: "https://blogging-5pzv.onrender.com/",
    accentGradient: "from-[#D94F30] via-[#FF8066] to-[#D94F30]",
    borderHover: "hover:border-[#D94F30]/60",
    badgeStyle: "bg-[#FF8066]/15 text-[#D94F30] border-[#FF8066]/45",
    details: {
      overview:
        "Blogify is a modern publishing and blogging platform focused on creating, managing, and discovering articles through a clean editorial interface.",
      problem:
        "Content platforms often sacrifice reading comfort for complex menus. Blogify prioritizes clean typography and straightforward article discovery.",
      features: [
        "Editorial article cards and clean reading-focused layout",
        "Article creation and management workflow",
        "Responsive design tailored for comfortable reading on any screen",
        "Modular React frontend styled with Tailwind CSS",
      ],
      role:
        "Built the editorial frontend interface, article card views, and responsive reading experience using React, JavaScript, and Tailwind CSS.",
      challenges:
        "Designing a layout that feels inviting for both writers and readers; achieved with balanced whitespace, clear hierarchy, and responsive cards.",
    },
  },
];
export const navigation = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Wins" },
  { id: "contact", label: "Contact" },
] as const;

export const heroContent = {
  name: "Altaf Raza",
  title: "Full Stack Developer",
  intro:
    "Building scalable web apps, real-time experiences, and AI-powered tools with clean product thinking.",
  availability: "Open to full stack and AI-focused opportunities",
  location: "Lucknow, Uttar Pradesh, India",
  spotlightPhrases: [
    "real-time collaboration platforms.",
    "AI-powered workflow tools.",
    "performance-first user experiences.",
  ],
};

export const heroMetrics = [
  {
    label: "Realtime systems",
    value: "WebRTC + Socket.io",
  },
  {
    label: "Problem solving",
    value: "200+ DSA",
  },
  {
    label: "Shipping stack",
    value: "Render, Vercel, AWS",
  },
];

export const aboutHighlights = [
  {
    key: "mern",
    title: "MERN foundation",
    description:
      "Comfortable building end-to-end products with React, Node.js, Express, and MongoDB.",
    meta: "Frontend to deployment-ready backend flows",
  },
  {
    key: "realtime",
    title: "Realtime product thinking",
    description:
      "Hands-on experience with WebRTC and Socket.io for low-latency collaboration features.",
    meta: "Video rooms, chat, presence, and session flow",
  },
  {
    key: "ai",
    title: "AI integrations",
    description:
      "Works across Python, OpenAI APIs, prompt-driven tools, and OpenCV-based experiments.",
    meta: "Useful AI, not AI for the sake of it",
  },
];

export const skillGroups = [
  {
    category: "Frontend",
    description: "Responsive interfaces with a strong focus on polish and usability.",
    level: 91,
    accent: "#78f9d1",
    items: ["React", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    category: "Backend",
    description: "APIs and realtime systems with scalable Node-based architecture.",
    level: 88,
    accent: "#8ab4ff",
    items: ["Node.js", "Express", "REST APIs", "Socket.io", "Authentication"],
  },
  {
    category: "Database",
    description: "Flexible data modeling for app flows, history, and analytics-ready systems.",
    level: 80,
    accent: "#b69cff",
    items: ["MongoDB", "MySQL"],
  },
  {
    category: "AI / ML",
    description: "Practical AI workflows from automation to computer vision and API-based tools.",
    level: 84,
    accent: "#ffb86f",
    items: ["Python", "OpenAI API", "OpenCV", "Prompt Engineering"],
  },
  {
    category: "DevOps / Cloud",
    description: "Deployment workflows that keep projects fast to ship and easy to maintain.",
    level: 82,
    accent: "#8ee3ff",
    items: ["AWS", "Render", "Vercel", "Git", "CI/CD"],
  },
];

export const projects = [
  {
    name: "MeetNow",
    role: "Realtime collaboration platform",
    description:
      "A video meeting app built for smooth multi-user sessions, integrated chat, and production-style delivery.",
    image: "/projects/meetnow-preview.svg",
    liveUrl: "https://meetnowfrontend.onrender.com/",
    githubUrl: "https://github.com/Ryanraza07/MeetNow",
    stack: ["React", "Node.js", "Express", "WebRTC", "Socket.io", "MongoDB", "Render"],
    highlights: [
      "Supports 10+ participants with low-latency streaming",
      "Real-time chat designed to stay under 100ms",
      "Authentication plus meeting history for returning users",
      "CI/CD workflow deployed on Render",
    ],
  },
  {
    name: "Portfolio Website",
    role: "Personal brand + performance showcase",
    description:
      "A developer portfolio focused on storytelling, responsive layout, and optimized routing/performance.",
    image: "/projects/portfolio-preview.svg",
    liveUrl: "https://personal-portfolio-ecru-phi.vercel.app/",
    githubUrl: "https://github.com/Ryanraza07/personal-portfolio-",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    highlights: [
      "Responsive portfolio experience with modular content sections",
      "Smooth navigation and lightweight UI transitions",
      "Optimized routing and performance-first frontend structure",
    ],
  },
];

export const experiences = [
  {
    company: "Infosys Springboard",
    role: "Full Stack Intern",
    period: "Program experience",
    location: "Remote / learning track",
    highlights: [
      "Worked through full stack implementation patterns with a focus on reusable components and API-driven flows.",
      "Strengthened responsive UI delivery, debugging habits, and product-minded problem solving.",
    ],
  },
  {
    company: "Dhex Media",
    role: "AI Intern",
    period: "Sep 2023 - Feb 2024",
    location: "Lucknow, India",
    highlights: [
      "Explored AI-enhanced cloud workflows using Python, DevOps concepts, and generative AI integrations.",
      "Worked on custom LLM ideas, prompt optimization, and real-time data-assisted AI experiences.",
    ],
  },
];

export const achievements = {
  primaryValue: "200+",
  primaryLabel: "DSA problems solved",
  summary:
    "Consistent practice across core data structures and interview-style patterns sharpened debugging speed, system thinking, and solution design.",
  supporting: [
    {
      title: "Realtime mindset",
      description: "Comfortable reasoning about low-latency interactions, presence, and room-based features.",
    },
    {
      title: "AI experimentation",
      description: "Enjoys combining OpenAI APIs, prompt engineering, and OpenCV into useful developer workflows.",
    },
    {
      title: "Cloud shipping",
      description: "Deploys projects with Render, Vercel, and AWS-oriented tooling without overcomplicating the stack.",
    },
  ],
};

export const contactDetails = {
  email: "raazaltaf009@gmail.com",
  phone: "+91 70072 34944",
  phoneHref: "tel:+917007234944",
  github: "https://github.com/Ryanraza07",
  linkedin: "https://www.linkedin.com/in/altaf-raza-b9460a309/",
  location: "Lucknow, Uttar Pradesh, India",
};

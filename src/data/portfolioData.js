// ============================================================
// portfolioData.js — Central content file for the portfolio.
// This single file controls all text, links, and lists shown
// across the site components.
// ============================================================

export const personalInfo = {
  name: "Sandeep Reddy k",
  firstName: "Sandeep Reddy k",
  brandName: "Sandeep Reddy k", // shown in the preloader, navbar and footer
  title: "Java Full Stack Developer",
  location: "Tumkur",
  phone: "+918147391253",
  emails: {
    primary: "sandeepreddyk793@gmail.com",
    secondary: "",
  },
  summary:
    "BE Electronics & Instrumentation graduate currently pursuing Java Full Stack Development, with a strong interest in software development, problem-solving, and building practical applications.",
  resumeUrl: "/Sandeepreddy final resume01.pdf", // stored inside /public
};

// TAP Academy — the academy you trained with. Used in the footer credit.
export const academy = {
  name: "TAP Academy",
  url: "https://thetapacademy.com/",
};

export const socialLinks = {
  github: "https://github.com/sandeepreddyk793-kms",
  linkedin: "https://linkedin.com/in/sandeep-reddy-k01",
  instagram: "https://www.instagram.com/Sandeepreddy_kms",
};

export const heroContent = {
  greeting: "Hi, I'm Sandeep Reddy k",
  titleHighlight: "Java Full Stack Developer",
  subtitle:
    "BE Electronics & Instrumentation graduate building practical Java web applications with strong fundamentals in software development and problem-solving.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:sandeepreddyk793@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Sandeepreddy final resume01.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  // HTML is allowed here (rendered with dangerouslySetInnerHTML) — keep it trusted text only.
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Sandeep Reddy k</span>, an enthusiastic engineering graduate based in Tumkur currently sharpening my Java Full Stack Development skills through the placement training program at TAP Academy. I have a foundation in Java, Python, and web technologies, and I enjoy learning new technologies and solving programming problems. My goal is to build scalable applications and grow as a software developer.`,
  techStack: ["Java", "Python", "SQL", "HTML & CSS", "JavaScript"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world products",
  description:
    "A structured step-by-step approach from understanding requirements to shipping reliable software.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "Understand user needs and break the problem into clear requirements before writing code.",
    },
    {
      number: "02",
      title: "Design",
      text: "Plan the MVC structure, database tables, and simple user flows for a clean experience.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Build practical features using Java, web technologies, SQL, and OOP fundamentals.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Test key workflows, fix issues, and prepare the application to run smoothly for users.",
    },
  ],
  endText: "Ready to ship!",
};

export const technicalSkills = {
  categories: [
    {
      title: "Programming",
      skills: [{ name: "Java" }, { name: "Python (Basics)" }],
    },
    {
      title: "Web Technologies",
      skills: [
        { name: "HTML" },
        { name: "CSS" },
        { name: "JavaScript (Basics)" },
      ],
    },
    {
      title: "Database",
      skills: [{ name: "SQL (Learning)" }],
    },
    {
      title: "Tools",
      skills: [
        { name: "VS Code" },
        { name: "Eclipse" },
        { name: "Git (Learning)" },
      ],
    },
    {
      title: "Core Concepts",
      skills: [
        { name: "OOP" },
        { name: "Arrays" },
        { name: "Loops" },
        { name: "Problem Solving" },
      ],
    },
  ],
};

export const leadershipList = [];

export const internshipsList = [];

export const softSkillsList = [
  {
    name: "Team Collaboration",
    icon: "🤝",
    desc: "Work effectively with teammates to share tasks, communicate progress, and complete group projects.",
  },
  {
    name: "Problem Solving",
    icon: "🧩",
    desc: "Break complex requirements into smaller logical steps to debug and build practical solutions.",
  },
  {
    name: "Communication",
    icon: "💬",
    desc: "Explain technical ideas, features, and project updates clearly to peers and mentors.",
  },
  {
    name: "Adaptability",
    icon: "🔄",
    desc: "Pick up new frameworks, tools, and coding concepts quickly while growing as a developer.",
  },
];

export const projects = [
  {
    id: "smart-qr-cafe-ordering-system",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "Smart QR Cafe Ordering System",
    description:
      "Developing a web application where customers scan a table QR code to place and track orders live from their phones while kitchen staff manage orders through a PIN-protected dashboard with waiter/bill requests, daily sales views, and pay-at-counter or demo online payments.",
    techTags: [
      "Java",
      "Servlets",
      "JSP",
      "JDBC",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
      "Apache Tomcat",
      "Maven",
    ],
    links: { github: "", demo: "" },
    isFlagship: true,
  },
  {
    id: "ecommerce-fashion-store-website",
    number: "02",
    badge: null,
    title: "E-Commerce Fashion Store Website (Ongoing)",
    description:
      "Developing a fashion store web application using MVC architecture. User registration, login, and product listing are complete, with shopping cart and order management currently in progress.",
    techTags: [
      "Java",
      "Servlets",
      "JSP",
      "JDBC",
      "MySQL",
      "HTML",
      "CSS",
      "Apache Tomcat",
      "Maven",
    ],
    links: { github: "", demo: "" },
    isFlagship: false,
  },
  {
    id: "smart-aquaponics-system",
    number: "03",
    badge: null,
    title: "Smart Aquaponics System",
    description:
      "Team project (SIT Tumakuru, 2025–2026) using NodeMCU ESP8266 to integrate fish farming with plant cultivation, featuring real-time temperature, water, and food monitoring, automated fish feeding, and remote control of pump, heater, and lights via a Wi-Fi web server.",
    techTags: [
      "NodeMCU ESP8266",
      "Embedded C++",
      "Arduino IDE",
      "IoT",
      "HTML",
      "DHT11",
      "Ultrasonic Sensors",
      "Servo Motor",
      "Relay Module",
    ],
    links: { github: "", demo: "" },
    isFlagship: false,
  },
];

// Used only by the optional Certificates component (bonus step)
export const certificates = {
  featured: [],
  viewAllUrl: "https://linkedin.com/in/sandeep-reddy-k01",
};

export const education = {
  degree: "BE. Electronics and Instrumentation Engineering",
  institution: "SIDDAGANGA INSTITUTE OF TECHNOLOGY",
  cgpa: "2023 - 2026",
  graduation: "2026",
  twelfth: "",
  tenth: "",
};

export const footerContent = {
  taglines: [
    "Java Full Stack Developer",
    "Java · SQL · Web Technologies",
    "Building practical applications",
  ],
  credential: "BE. Electronics and Instrumentation Engineering",
  copyright: `© ${new Date().getFullYear()} Sandeep Reddy k | Built with React`,
};

// EmailJS — read from .env.local (variables must start with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};

import { CiLinkedin } from "react-icons/ci";
import { FaAngular, FaPython, FaJs, FaMagic, FaWhatsapp, FaPlug, FaCloud, FaProjectDiagram, FaHtml5, FaCss3Alt, FaNodeJs, FaGitAlt, FaTachometerAlt, FaBug } from "react-icons/fa";
import { AiFillGithub } from "react-icons/ai";
import { SiApachecordova, SiCanvas, SiMui, SiRedux, SiTailwindcss, SiTypescript, SiWebpack } from "react-icons/si";
import { MdOutlineAlternateEmail } from "react-icons/md";
import { IoCallOutline, IoLocationOutline } from "react-icons/io5";
import { FaReact } from "react-icons/fa6";
import { BsTelephoneFill } from "react-icons/bs";


export const navigation = [
  { name: "Home", id: "header" },
  { name: "About", id: "about" },
  { name: "Experience", id: "experience" },
  { name: "Projects", id: "recentprojects" },
  { name: "Contact", id: "contact" },
];


export const techStack = [
  { name: "ReactJS", icon: <FaReact /> },
  { name: "Angular", icon: <FaAngular /> },
  { name: "JavaScript (ES6+)", icon: <FaJs /> },
  { name: "TypeScript", icon: <SiTypescript /> },

  { name: "Redux", icon: <SiRedux /> },
  { name: "Context API", icon: <FaProjectDiagram /> },

  { name: "HTML5", icon: <FaHtml5 /> },
  { name: "CSS3", icon: <FaCss3Alt /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Material UI", icon: <SiMui /> },

  { name: "Konva.js", icon: <SiCanvas /> },
  { name: "GSAP", icon: <FaMagic /> },

  { name: "WebSockets", icon: <FaPlug /> },
  { name: "REST APIs", icon: <FaCloud /> },

  { name: "Apache Cordova", icon: <SiApachecordova /> },

  { name: "Node.js (Basics)", icon: <FaNodeJs /> },
  { name: "Python", icon: <FaPython /> },

  { name: "Git & GitHub", icon: <FaGitAlt /> },
  { name: "Webpack / Vite", icon: <SiWebpack /> },

  { name: "Performance Optimization", icon: <FaTachometerAlt /> },
  { name: "Debugging & Profiling", icon: <FaBug /> },
];



export const experiences = [
  {
    position: "Senior Frontend Developer",
    company: "Tech Innovations Inc.",
    duration: "2021 - Present",
    responsibilities: [
      "Lead the development of responsive web applications using React, TypeScript, and Next.js",
      "Collaborate with UX designers to implement pixel-perfect interfaces",
      "Optimize application performance, reducing load times by 40%",
      "Mentor junior developers and conduct code reviews"
    ],
    achievements: [
      "Implemented a design system that reduced development time by 30%",
      "Led migration from class components to functional components with hooks",
      "Received 'Employee of the Year' award in 2022"
    ],
    skills: ["React", "TypeScript", "Next.js", "GraphQL", "Jest"]
  },
  {
    position: "Frontend Developer",
    company: "Digital Solutions LLC",
    duration: "2018 - 2021",
    responsibilities: [
      "Developed and maintained company's main product using Angular",
      "Worked closely with backend team to design RESTful APIs",
      "Implemented automated testing with Cypress",
      "Participated in agile development process"
    ],
    achievements: [
      "Reduced production bugs by 60% through improved testing",
      "Designed and implemented a reusable component library"
    ],
    skills: ["Angular", "JavaScript", "SCSS", "REST APIs", "Cypress"]
  },
];


export const recentProjects = [
  {
    title: "South-rummy Website",
    description: "A professional portfolio site built with Angular. Showcases projects, blogs, and contact info with clean UI, responsive design, RESTful APIs, and secure payment integration.",
    image: "south_rummy_website",
    link: "https://southrummy.com/",
    technologies: [
      { name: "Angular", icon: "angular" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "CSS3", icon: "css3" },
      { name: "HTML5", icon: "html5" },
      { name: "RESTful APIs", icon: "api" }
    ]
  },
  {
    title: "Rajpoker Website",
    description: "A professional portfolio site built with Angular. Showcases projects, blogs, and contact info with clean UI, responsive design, RESTful APIs, and secure payment integration.",
    image: "rajpoker_website",
    link: "https://staging.rajpoker.com/",
    technologies: [
      { name: "Angular", icon: "angular" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "CSS3", icon: "css3" },
      { name: "HTML5", icon: "html5" },
      { name: "RESTful APIs", icon: "api" },
      { name: "Payment Gateways", icon: "payment" }
    ]
  },
  {
    title: "Rajpoker H5 Game",
    description: "A high-performance, real-time multiplayer poker game platform featuring live interactions, advanced animations, multi-language support, and secure deposit & withdrawal systems. Packaged as .apk, .exe, .ipa, and .dmg using Cordova.",
    image: "rajpoker_game",
    link: "https://staging.rajpoker.com/pokerh5/",
    technologies: [
      { name: "React.js", icon: "react" },
      { name: "GSAP", icon: "gsap" },
      { name: "Konva", icon: "konva" },
      { name: "WebSocket", icon: "socket" },
      { name: "Socket.io", icon: "socket-io" },
      { name: "Bootstrap", icon: "bootstrap" }
    ]
  },
  {
    title: "Playbet Website",
    description: "A professional portfolio site built with Angular. Showcases projects, blogs, and contact info with clean UI, responsive design, RESTful APIs, and secure payment integration.",
    image: "playbet_website",
    link: "https://play.bet.ar/",
    technologies: [
      { name: "Angular", icon: "angular" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "CSS3", icon: "css3" },
      { name: "HTML5", icon: "html5" },
      { name: "RESTful APIs", icon: "api" }
    ]
  },
  {
    title: "RiverPoker H5 Game",
    description: "A high-performance, real-time multiplayer poker game platform featuring live interactions, advanced animations, multi-language support, and secure deposit & withdrawal systems. Packaged as .apk, .exe, .ipa, and .dmg using Cordova.",
    image: "riverpoker_game",
    link: "https://www.riverpoker.com/pokerh5/",
    technologies: [
      { name: "React.js", icon: "react" },
      { name: "GSAP", icon: "gsap" },
      { name: "Konva", icon: "konva" },
      { name: "WebSocket", icon: "socket" },
      { name: "Socket.io", icon: "socket-io" },
      { name: "Bootstrap", icon: "bootstrap" }
    ]
  },
  {
    title: "KingsRoom24 H5 Game",
    description: "An interactive poker game with real-time gameplay, smooth animations using GSAP & Konva, third-party game integrations, multi-language support, and secure payment gateway integrations.",
    image: "kingsroom24_game",
    link: "https://www.kingsroom24.com/pokerh5/",
    technologies: [
      { name: "React.js", icon: "react" },
      { name: "GSAP", icon: "gsap" },
      { name: "Konva", icon: "konva" },
      { name: "WebSocket", icon: "socket" },
      { name: "Socket.io", icon: "socket-io" },
      { name: "Bootstrap", icon: "bootstrap" }
    ]
  },
  {
    title: "Clansaga Website",
    description: "A professional portfolio site built with Angular. Showcases projects, blogs, and contact info with clean UI, responsive design, RESTful APIs, and secure payment integration.",
    image: "clansaga_website",
    link: "https://clansaga.xyz/",
    technologies: [
      { name: "Angular", icon: "angular" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "CSS3", icon: "css3" },
      { name: "HTML5", icon: "html5" },
      { name: "RESTful APIs", icon: "api" },
      { name: "Payment Gateways", icon: "payment" }
    ]
  },
  {
    title: "RRR Casino Website",
    description: "A casino-themed website built using Angular with modern UI, multi-language support, RESTful APIs, and secure deposit & withdrawal functionality.",
    image: "rrrcasino_website",
    link: "https://rrrcasino.com/",
    technologies: [
      { name: "Angular", icon: "angular" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "CSS3", icon: "css3" },
      { name: "HTML5", icon: "html5" },
      { name: "RESTful APIs", icon: "api" },
      { name: "Payment Gateways", icon: "payment" }
    ]
  },
  {
    title: "RiverPoker Website",
    description: "A dynamic website built with Angular that supports multi-language (English, Persian), currency exchange, RESTful APIs, and secure deposit & withdrawal flows for poker players.",
    image: "riverpoker_website",
    link: "https://www.riverpoker.com/",
    technologies: [
      { name: "Angular", icon: "angular" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "CSS3", icon: "css3" },
      { name: "HTML5", icon: "html5" },
      { name: "RESTful APIs", icon: "api" },
      { name: "Payment Gateways", icon: "payment" },
      { name: "Currency Exchange", icon: "currency" },
      { name: "Multi-Language Support", icon: "language" }
    ]
  },
  {
    title: "KingzPoker SPA",
    description: "Single Page Application (SPA) built using React & Vite for optimal performance. Features fast loading, multiple integrated poker games, and full responsiveness for desktop and mobile devices.",
    image: "kingspoker_landing_page",
    link: "https://staging.kingzpoker.com/",
    technologies: [
      { name: "React.js", icon: "react" },
      { name: "Vite", icon: "vite" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "CSS3", icon: "css3" },
      { name: "HTML5", icon: "html5" }
    ]
  },
  {
    title: "American Roulette Game",
    description: "Interactive American Roulette game with real-time WebSocket-based multiplayer support, smooth animations powered by GSAP, and fully responsive design across all devices.",
    image: "american_roulette_non_timer",
    link: "",
    technologies: [
      { name: "React.js", icon: "react" },
      { name: "WebSocket", icon: "socket" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "GSAP", icon: "gsap" },
      { name: "CSS3", icon: "css3" },
      { name: "HTML5", icon: "html5" }
    ]
  },
  {
    title: "European Roulette Game",
    description: "A real-time European Roulette game featuring WebSocket multiplayer support, dynamic animations, and a clean, responsive UI design for smooth gameplay.",
    image: "europian_roulette_non_timer",
    link: "",
    technologies: [
      { name: "React.js", icon: "react" },
      { name: "WebSocket", icon: "socket" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "GSAP", icon: "gsap" },
      { name: "CSS3", icon: "css3" },
      { name: "HTML5", icon: "html5" }
    ]
  },
  {
    title: "Church Static Website (personal project)",
    description: "A fast and simple static website built using React and Vite to display church information, events, and contact details in a clean and responsive layout.",
    image: "church_website",
    link: "https://dsp-site-five.vercel.app/",
    technologies: [
      { name: "React.js", icon: "react" },
      { name: "Vite", icon: "vite" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "CSS3", icon: "css3" },
      { name: "HTML5", icon: "html5" }
    ]
  }
];


export const contactInfo = [
  {
    name: "Email",
    icon: <MdOutlineAlternateEmail />,
    value: "rajupuli090322@gmail.com",
  },
  {
    name: "Phone",
    icon: <IoCallOutline />,
    value: "+91 9133443451",
  },
  {
    name: "Address",
    icon: <IoLocationOutline />,
    value: "Hyderabad, Telangana, India",
  },
];


export const socialHandles = [
  {
    name: "Github",
    icon: <AiFillGithub />,
    link: "https://github.com/raju-puli",
  },
  {
    name: "LinkedIn",
    icon: <CiLinkedin />,
    link: "https://www.linkedin.com/in/rajupuli/",
  },
  {
    name: "WhatsApp",
    icon: <FaWhatsapp />,
    link: "https://wa.me/919133443451",
  },

  {
    name: "Phone",
    icon: <BsTelephoneFill />,
    link: "tel:+919133443451",
  },
];


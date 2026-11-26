export const personalInfo = {
  name: "Hari Krishnan C",
  title: "XR ENGINEER | GAME DEVELOPER | IMMERSIVE EXPERIENCE BUILDER",
  tagline: "I build immersive AR/VR experiences and interactive games using Unity, C#, real-time 3D systems and intelligent technologies.",
  headline: "Building Immersive Worlds and Interactive Experiences.",
  roles: [
    "XR Engineer",
    "Game Developer",
    "AR/VR Developer",
    "Gameplay Programmer",
    "Immersive Experience Builder",
  ],
  email: "harikrishnanofficialdev@gmail.com",
  phone: "+91 9361249474",
  linkedin: "https://www.linkedin.com/in/hari-krishnan-973b36267/",
  location: "Tamil Nadu, India",
  github: "https://github.com/hkhearts",
  itch: "https://hkhearts.itch.io",
  portfolio: "https://hk-s-portfolio.vercel.app",
  youtube: "https://youtube.com/@Mind.Space.Evidence.",
  youtubeName: "Mind.Space.Evidence",
  summary: "Computer Science Engineering student and developer focused on XR, AR/VR development, Unity game development, immersive experiences and interactive systems.",
  about: "I am a Computer Science Engineering student and developer focused on XR, AR/VR development, Unity game development, immersive experiences and interactive systems. I build immersive AR/VR experiences and interactive games using Unity, C#, real-time 3D systems and intelligent technologies. My background spans Oculus Quest VR development using the Meta XR SDK and XR Interaction Toolkit, dual-mode AR architectures with AR Foundation, real-time physics and fluid simulations, 3D environment modeling in Blender, reinforcement learning with Unity ML-Agents, and computer vision with MediaPipe and OpenCV.",
};

export const education = [
  { degree: "B.E. Computer Science & Engineering", institution: "Ramco Institute of Technology", duration: "2023–2027", score: "CGPA: 8.41" },
  { degree: "Higher Secondary (12th)", institution: "Jaycees Matric Hr. Sec. School", duration: "2021–2023", score: "90%", location: "Rajapalayam" },
  { degree: "Primary (10th)", institution: "VNUAPT Mat Hr Sec School", duration: "up to 2021", score: "100%" },
];

export const roles = [
  { role: "Junior Developer", company: "4Friends Studio — Sairam Incubation", desc: "Game dev & VR at Sri Sairam Engineering College Incubator." },
  { role: "Student Lead", company: "RIT XR R&D Center", desc: "Leading student initiatives in spatial computing, AR/VR and 3D modeling." },
  { role: "Chief Software Architect", company: "Folonite", desc: "Architecture for neurotechnology and interactive applications." },
];

export interface Internship {
  title: string;
  org: string;
  location: string;
  from: string;
  to: string;
  mode: string;
  link?: string;
  description?: string;
  highlights?: string[];
}

export const internships: Internship[] = [
  {
    title: "VR and Game Development Intern",
    org: "Sairam Incubator Innovation Center",
    location: "Chennai",
    from: "Jun 2025",
    to: "Jul 2025",
    mode: "Offline",
    link: "/experience/Sairam/IMG_20241025_0001.pdf",
    description: "Developed Oculus Quest applications using Unity, C#, Meta XR SDK, and XR Interaction Toolkit with an emphasis on immersive UX.",
    highlights: [
      "Engineered Oculus Quest applications using Unity, C#, Meta XR SDK and XR Interaction Toolkit with emphasis on immersive UX.",
      "Developed realistic fluid simulations for a VR Color Sorting application using Shader Graph and real-time physics.",
      "Optimized runtime performance sustaining a stable 72 FPS in VR, delivering smoother motion and seamless user immersion.",
    ],
  },
  {
    title: "Game Developer Intern",
    org: "Magnion Technology",
    location: "Onsite",
    from: "Mar 2024",
    to: "Jul 2024",
    mode: "Offline",
    link: "/experience/Magnion/Hari Krishnan.pdf",
    description: "Developed a 2D top-down cave runner in Unity with custom animations and cutscenes.",
    highlights: [
      "Developed a 2D top-down cave runner in Unity with 2D animations and cutscenes.",
      "Created Aseprite sprites and built the cave system.",
      "Collaborated on game design and story writing.",
    ],
  },
  {
    title: "Student Intern — R&D Center",
    org: "RIT XR R&D Center",
    location: "RIT Campus",
    from: "Jun 2025",
    to: "Present",
    mode: "Offline",
    description: "Spatial computing research, interactive 3D simulations, and student workshops.",
  },
  {
    title: "Automation Developer",
    org: "The Ramco Cements Ltd",
    location: "Ariyalur",
    from: "Apr 2025",
    to: "Apr 2025",
    mode: "Offline",
    description: "Industrial plant automation and software workflow integrations.",
  },
  {
    title: "Java Developer Intern",
    org: "ShadowFox",
    location: "Remote",
    from: "Dec 2024",
    to: "Dec 2024",
    mode: "Online",
    description: "Object-oriented backend services and algorithmic logic.",
  },
  {
    title: "Python Developer Intern",
    org: "CodSoft",
    location: "Remote",
    from: "Oct 2023",
    to: "Nov 2023",
    mode: "Online",
    description: "Python application programming and data manipulation scripts.",
  },
];

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "XR & Immersive Technologies",
    skills: ["AR", "VR", "XR", "Meta XR SDK", "XR Interaction Toolkit", "AR Foundation", "ARCore", "Vuforia", "WebXR"],
  },
  {
    title: "Game Development",
    skills: ["Unity", "C#", "Gameplay Programming", "Game Mechanics", "Physics Systems", "Collision Systems", "Animation", "Game Optimization", "Real-time Simulation"],
  },
  {
    title: "AI & Computer Vision",
    skills: ["Reinforcement Learning", "Unity ML-Agents", "Computer Vision", "OpenCV", "MediaPipe", "AI-Driven Navigation", "Autonomous Agents", "Behavioral Systems"],
  },
  {
    title: "3D Development",
    skills: ["Blender", "SketchUp Pro", "3D Environment Design", "Real-Time Rendering"],
  },
  {
    title: "Programming Languages",
    skills: ["C#", "C++", "Python", "Lua", "Java"],
  },
  {
    title: "Development Tools",
    skills: ["Aseprite", "Figma", "GIMP", "GitHub", "Visual Studio", "Meta Quest 3", "SQLite"],
  },
];

export const coreSkills = [
  "Unity", "C#", "Meta XR SDK", "XR Interaction Toolkit", "AR Foundation", "ARCore", "Vuforia", "WebXR",
  "Gameplay Programming", "Physics Systems", "Collision Systems", "Animation", "Game Optimization",
  "Blender", "SketchUp Pro", "3D Environments", "Real-Time Rendering",
  "Reinforcement Learning", "Unity ML-Agents", "Computer Vision", "OpenCV", "MediaPipe",
  "C++", "Python", "Lua", "Java", "Aseprite", "Figma", "Meta Quest 3", "GitHub",
];

export interface Project {
  name: string;
  description: string;
  tech: string;
  year: string;
  category: string;
  repo?: string;
  itch?: string;
  slug: string;
  images?: string[];
  highlights?: string[];
}

export const flagshipProjects: Project[] = [
  {
    name: "The Cup Riser",
    description: "A fast-paced timing-based arcade game that challenges focus, precision and reaction speed.",
    tech: "Unity, C#, Blender, Raycasting Physics",
    year: "Sep 2026",
    category: "Game Development",
    itch: "https://hkhearts.itch.io/the-cup-riser",
    slug: "the-cup-riser",
    highlights: [
      "Developed timing-based arcade gameplay testing focus, precision and reaction speed.",
      "Implemented a multiple-raycaster system to measure cup-to-camera distance accurately.",
      "Created 3D assets, including chair, table and cup, using Blender.",
      "Focused on interaction timing and gameplay responsiveness.",
    ],
  },
  {
    name: "Calm Court VR",
    description: "A VR basketball experience designed as an immersive stress-relief system.",
    tech: "Unity, C#, XR Interaction Toolkit, Meta XR SDK, Spatial Audio",
    year: "Jul 2026",
    category: "XR / VR",
    repo: "https://github.com/hkhearts/Vr-BasketBAll-Proj",
    slug: "calm-court-vr",
    highlights: [
      "Developed an immersive basketball experience using Unity and XR Interaction Toolkit.",
      "Implemented stress-score calculations using pre-session and post-session questionnaires.",
      "Created an immersive virtual court environment with interactive ball physics.",
      "Integrated ambient audio and realistic acoustics for psychological decompression.",
      "Developed an interactive VR experience emphasizing spatial interaction and comfort.",
    ],
  },
  {
    name: "ShadeIQ",
    description: "An AI-assisted augmented reality beauty experience featuring real-time facial tracking, virtual makeup interaction, inventory integration and skin-analysis reporting.",
    tech: "WebAR, MediaPipe 478-Point, OpenCV, Django, SQLite",
    year: "Jun 2026",
    category: "AR / Computer Vision",
    repo: "https://github.com/hkhearts/ARmakeUp-NaturalsHackathon",
    slug: "shade-iq",
    images: [
      "/hackathon/Naturals/1779559726291.jpg",
      "/hackathon/Naturals/1779559727262.jpg",
      "/hackathon/Naturals/1779559727396.jpg",
      "/hackathon/Naturals/1779559727415.jpg",
      "/hackathon/Naturals/1779559747402.jpg",
      "/hackathon/Naturals/1779559748964.jpg",
    ],
    highlights: [
      "Developed real-time virtual makeup try-on with high facial tracking fidelity.",
      "Integrated MediaPipe 478-point facial mesh tracking for dynamic feature placement.",
      "Built custom barcode scanner syncing live cosmetic inventory into a virtual palette.",
      "Engineered 'BeautyID' skin-analysis reports with personalized tone recommendations.",
      "Supported HD session captures for customer consultation reviews.",
    ],
  },
  {
    name: "Shooting Shougun",
    description: "A top-down wave shooter game featuring multiple levels, enemy waves, weapon systems and mobile performance optimization.",
    tech: "Unity 3D, C#, Vulkan Graphics, Mobile Culling, Real-time Combat",
    year: "Jan 2026",
    category: "Game Development",
    slug: "shooting-shougun",
    highlights: [
      "Developed a fast-paced top-down shooter with multiple progressive levels.",
      "Designed dynamic enemy-wave systems with adaptive spawn states.",
      "Modeled weapon systems (shotgun, pistol, AK-47) with manual and automatic firing modes.",
      "Optimized game performance for mobile hardware using object culling and Vulkan graphics.",
    ],
  },
  {
    name: "Car Simulator",
    description: "An immersive driving simulator designed around exposure-therapy concepts for vehicular trauma recovery.",
    tech: "Unity 3D, C#, Logitech Playseat SDK, Multi-Display System, Procedural Traffic",
    year: "Oct 2025",
    category: "Simulation",
    repo: "https://github.com/hkhearts/Car-Sim",
    slug: "car-simulator",
    highlights: [
      "Developed a driving simulator in Unity integrating the Logitech Playseat hardware SDK.",
      "Architected a three-monitor simulation environment for wide field-of-view spatial awareness.",
      "Mapped low-latency inputs to real-time vehicle dynamics and tire friction physics.",
      "Developed procedural traffic system with AI complexity that scales dynamically per simulation stage.",
    ],
  },
  {
    name: "Hybrid AR Ecosystem",
    description: "An augmented reality ecosystem that combines marker-based tracking, markerless spatial mapping, interactive 3D origami guides and virtual heritage environments.",
    tech: "AR Foundation, Unity, C#, ARCore, Vuforia, 3D Spatial Anchors",
    year: "Aug 2025",
    category: "AR",
    repo: "https://github.com/hkhearts/Origami",
    slug: "hybrid-ar-ecosystem",
    highlights: [
      "Developed a dual-mode AR system fusing marker-based tracking and markerless spatial mapping.",
      "Created animated 3D origami folding guides overlaid directly on physical crafts.",
      "Anchored full-scale virtual heritage environments using AR Foundation plane detection.",
      "Optimized real-time spatial interaction, visual tracking stability, and interactive learning.",
    ],
  },
];

export const allProjects: Project[] = [
  ...flagshipProjects,
  {
    name: "Cisco Packet 3D VR Models",
    description: "3D VR-ready models of Cisco networking hardware (routers, laptops, switches) for interactive educational simulations.",
    tech: "Blender, SketchUp, Unity 3D",
    year: "2025",
    category: "3D Development",
    slug: "cisco-3d",
    images: [
      "/projects/cisco/cisco 1.png",
      "/projects/cisco/Internet.png",
      "/projects/cisco/Laptop.png",
      "/projects/cisco/Router.png",
    ],
    highlights: [
      "Modeled high-precision modular 3D networking assets for virtual VR laboratory simulations.",
      "Optimized low-poly geometry and PBR materials for real-time rendering in Unity.",
    ],
  },
  {
    name: "Recipe AI 3D Models",
    description: "3D visual assets and culinary props modeled for an interactive augmented reality recipe overlay application.",
    tech: "Blender, SketchUp",
    year: "2025",
    category: "3D Development",
    slug: "recipe-3d",
    images: [
      "/projects/3dmodel/IMG-20250930-WA0002.jpg",
      "/projects/3dmodel/IMG-20250930-WA0003.jpg",
      "/projects/3dmodel/IMG-20250930-WA0004.jpg",
      "/projects/3dmodel/IMG-20250930-WA0005.jpg",
    ],
    highlights: [
      "Designed and textured food props with realistic surface shaders for AR visualization.",
      "Exported optimized GLTF/FBX models tailored for real-time mobile AR.",
    ],
  },
  {
    name: "RIT College Tour",
    description: "Virtual guided AR/VR tour of the Ramco Institute of Technology campus with interactive spatial hotspots.",
    tech: "Unity, ARCore, C#, Spatial Computing",
    year: "2025",
    category: "XR / VR",
    repo: "https://github.com/hkhearts/rittour",
    slug: "rit-tour",
    highlights: [
      "Built immersive interactive 360-degree tour nodes and 3D spatial points of interest.",
      "Implemented campus wayfinding and architectural hotspot overlays.",
    ],
  },
  {
    name: "Indoor Navigation System",
    description: "AR-based indoor navigation using spatial anchors and real-time pathfinding for large campus complexes.",
    tech: "Unity, ARCore, Immersal SDK, C#",
    year: "2025",
    category: "AR",
    slug: "indoor-navigation",
    highlights: [
      "Engineered spatial anchor-based positioning for GPS-denied indoor environments.",
      "Implemented real-time A* pathfinding with directional 3D AR chevron overlays.",
    ],
  },
  {
    name: "Carpet Man",
    description: "3D superhero action game featuring custom physics, character mobility, and enemy AI behaviors.",
    tech: "Unity, C#, RigidBody Physics, State Machines",
    year: "2024",
    category: "Game Development",
    slug: "carpet-man",
    highlights: [
      "Architected responsive 3D character controller with custom jumping and flight dynamics.",
      "Implemented enemy patrol, pursuit, and attack finite state machines.",
    ],
  },
  {
    name: "City Car Racer",
    description: "High-octane racing game with multiple car archetypes, custom suspension physics, and competitive speed mechanics.",
    tech: "Unity, C#, WheelCollider Physics",
    year: "2024",
    category: "Game Development",
    slug: "city-car-racer",
    highlights: [
      "Tuned realistic vehicle wheel collider physics, torque curves, and drifting mechanics.",
      "Built checkpoint timing system and dynamic split-time dashboard.",
    ],
  },
  {
    name: "Haunted Lemon",
    description: "Atmospheric horror thriller game with surreal mechanics, environmental storytelling, and ambient tension.",
    tech: "Unity, C#, Dynamic Lighting, Audio Mixers",
    year: "2024",
    category: "Game Development",
    slug: "haunted-lemon",
    highlights: [
      "Developed lighting and volumetric fog systems to induce tension and psychological thrill.",
      "Integrated spatial audio cues triggered by player proximity and stealth interactions.",
    ],
  },
  {
    name: "YAP Compiler",
    description: "Custom programming language compiler featuring lexical tokenization, recursive descent parsing, and abstract syntax tree generation.",
    tech: "C#, .NET, Compiler Design",
    year: "2025",
    category: "Dev Tools",
    slug: "yap-compiler",
    highlights: [
      "Engineered lexer and parser producing detailed syntax trees and error diagnostics.",
      "Implemented semantic evaluation and intermediate code generation.",
    ],
  },
  {
    name: "Seven Segment Display AI",
    description: "Computer vision deep learning model detecting and reading numeric readings from industrial seven-segment displays in real time.",
    tech: "YOLO, OpenCV, Python",
    year: "2025",
    category: "AI / Computer Vision",
    slug: "seven-segment-ai",
    highlights: [
      "Trained YOLO model on edge cases with varied lighting and glare on industrial meters.",
      "Extracted numerical metrics with OCR post-processing pipelines.",
    ],
  },
  {
    name: "CCTV Camera AI",
    description: "Computer vision surveillance analytics system utilizing OpenCV for real-time motion detection and boundary monitoring.",
    tech: "OpenCV, Python",
    year: "2024",
    category: "AI / Computer Vision",
    slug: "cctv-ai",
    highlights: [
      "Implemented background subtraction and contour tracking for real-time video feeds.",
      "Engineered automated perimeter alerts with minimal computational latency.",
    ],
  },
  {
    name: "AR VR Lab Design",
    description: "Detailed 3D architectural model of an augmented and virtual reality laboratory facility for educational and R&D installations.",
    tech: "SketchUp Pro, 3D Modeling",
    year: "2024",
    category: "3D Development",
    slug: "ar-vr-lab",
    highlights: [
      "Designed spatial room layout incorporating Quest 3 play boundaries and sensor tracking zones.",
      "Created ergonomic hardware stations and visualization presentation zones.",
    ],
  },
];

export interface Certificate {
  name: string;
  issuer: string;
  year: string;
  folder: string;
  file: string;
  grade?: string;
  verification?: string;
}

export const certificates: Certificate[] = [
  {
    name: "Foundation for Virtual and Augmented Reality Systems",
    issuer: "NPTEL (IIT Guwahati / Swayam)",
    year: "2026",
    folder: "NPTEL",
    file: "Screenshot 2026-06-28 115620.png",
    grade: "Elite + Silver (Score: 81%)",
  },
  {
    name: "Verified Junior Game Developer",
    issuer: "Unity Learn",
    year: "2025",
    folder: "Cursa",
    file: "cursa.jpg",
    grade: "Verified Credential",
  },
  {
    name: "Learn C++ Advanced: Master Classes on OOPs and Templates",
    issuer: "Udemy",
    year: "2024",
    folder: "CppAdvanced",
    file: "1764651581441.jpg",
    grade: "Advanced Certificate",
  },
  {
    name: "AI-Driven Internet Digital Presence & Acceleration",
    issuer: "TrustGrid.ai",
    year: "2026",
    folder: "TrustGrid",
    file: "trustgrid_ai_presence.png",
    grade: "Certificate of Completion",
  },
  {
    name: "Applied Accelerated Artificial Intelligence",
    issuer: "NPTEL (IIT Guwahati / Swayam)",
    year: "2026",
    folder: "NPTEL",
    file: "nptel_accelerated_ai.png",
    grade: "Elite (Score: 69%)",
  },
  {
    name: "Gaming AI Developer Certification",
    issuer: "Itronics Solutions",
    year: "2024",
    folder: "Itronics",
    file: "pitsonix.jpg",
    grade: "Certified Associate",
  },
  {
    name: "Generative AI Course Completion",
    issuer: "LinkedIn Learning",
    year: "2024",
    folder: "GenAi",
    file: "1764783567397.jpg",
    grade: "Completed",
  },
  {
    name: "Cisco Cybersecurity",
    issuer: "Cisco Networking Academy",
    year: "2026",
    folder: "CiscoCyber",
    file: "Screenshot 2026-06-28 115907.png",
    grade: "Certified",
  },
  {
    name: "PixelVerse Game & Tech Certificate",
    issuer: "PixelVerse",
    year: "2025",
    folder: "PixelVerse",
    file: "8a4fc53c-1855-4581-b820-8465f665e4ec.jpg",
    grade: "Certified",
  },
  {
    name: "SIMATS Certificate of Excellence",
    issuer: "SIMATS",
    year: "2025",
    folder: "Simats",
    file: "1760185985446.jpg",
    grade: "Awarded",
  },
  {
    name: "Meta Frontend Developer Specialization",
    issuer: "Meta / Coursera",
    year: "2023",
    folder: "MetaFrontend",
    file: "CERTIFICATE_LANDING_PAGE~VDWGBGU7TPXA.jpeg",
    grade: "Specialization",
  },
  {
    name: "Film Show Visual Media Award",
    issuer: "RIT, IE(I)",
    year: "2025",
    folder: "FilmShow",
    file: "Screenshot 2026-06-28 121253.png",
    grade: "Awarded",
  },
];

export const hackathonDetails = [
  {
    slug: "naturals-hackathon",
    name: "Naturals Beauty Tech Hackathon",
    organizer: "Naturals Salon",
    year: "2026",
    award: "Second Runner-up",
    prize: "INR 25,000 Award",
    description: "Built ShadeIQ — an AI-assisted augmented reality beauty experience featuring real-time MediaPipe facial tracking, virtual makeup try-on, barcode inventory sync, and BeautyID skin-analysis reports. Secured Second Runner-up with an INR 25,000 cash prize.",
    images: [
      "/hackathon/Naturals/1779559726291.jpg",
      "/hackathon/Naturals/1779559727262.jpg",
      "/hackathon/Naturals/1779559727396.jpg",
      "/hackathon/Naturals/1779559727415.jpg",
      "/hackathon/Naturals/1779559747402.jpg",
      "/hackathon/Naturals/1779559748964.jpg",
    ],
  },
  {
    slug: "trident-2k26",
    name: "TRIDENT National Symposium",
    organizer: "Trident College",
    year: "2026",
    award: "First Place",
    prize: "INR 1,000 Award",
    description: "Won First Place presenting advanced augmented reality systems and spatial interaction frameworks at the TRIDENT National Technical Symposium.",
    images: [
      "/hackathon/Trident/1771600032353.jpg",
      "/hackathon/Trident/1771600032569.jpg",
      "/hackathon/Trident/1771600032570.jpg",
      "/hackathon/Trident/1771600032614.jpg",
    ],
  },
  {
    slug: "simats-qmodelx",
    name: "SIMATS QModelX",
    organizer: "SIMATS",
    year: "2025",
    award: "Second Runner-up",
    prize: "Certificate of Appreciation",
    description: "Engineered an intelligent modeling and predictive system, earning Second Runner-up and a Certificate of Appreciation.",
    images: [
      "/hackathon/Simats/1760375792396.jpg",
      "/hackathon/Simats/1760375792461.jpg",
      "/hackathon/Simats/1760375792634.jpg",
      "/hackathon/Simats/1760375792730.jpg",
      "/hackathon/Simats/1760375792811.jpg",
      "/hackathon/Simats/1760375792842.jpg",
      "/hackathon/Simats/1760375792860.jpg",
    ],
  },
  {
    slug: "xplay-game-jam",
    name: "X-Play Game Jam",
    organizer: "SRM, Aaruush '24",
    year: "2025",
    award: "2nd Place",
    description: "Developed an innovative AR-integrated game in 48 hours at X-Play Game Jam. Our entry secured 2nd place with unique gameplay mechanics.",
    images: ["/hackathon/Xplay/1764783362568.jpg"],
  },
  {
    slug: "startup-spotlight",
    name: "StartUp SpotLight",
    organizer: "Guru Jambeshwar Univ., Delhi",
    year: "2025",
    award: "Finalist",
    description: "Pitched an immersive technology startup concept at the national StartUp SpotLight competition, reaching the national finals.",
    images: [
      "/hackathon/StartupSpotlight/1724002295848.jpg",
      "/hackathon/StartupSpotlight/1724002296520.jpg",
    ],
  },
  {
    slug: "hackbeyond",
    name: "HackBeyondLimits",
    organizer: "Rathinam College",
    year: "2025",
    award: "Finalist",
    description: "Competed in HackBeyondLimits pushing real-time spatial computing and interaction boundaries in a 24-hour sprint.",
    images: [
      "/hackathon/HackBeyond/IMG20250222214358.jpg",
      "/hackathon/HackBeyond/IMG20250224140314.jpg",
    ],
  },
  {
    slug: "virtual-playground",
    name: "Virtual Playground Game Dev Challenge",
    organizer: "IIT Patna",
    year: "2025",
    award: "Participated",
    description: "Participated in the Game Development Challenge at IIT Patna's Virtual Playground event.",
    images: ["/hackathon/VirtualPlayground/VirtualPlaygroundGD.jpg"],
  },
  {
    slug: "code-fusion",
    name: "Code Fusion 2.0",
    organizer: "Chandigarh University",
    year: "2025",
    award: "Finalist",
    description: "Reached the finals of Code Fusion 2.0 at Chandigarh University with an interactive AR solution.",
    images: ["/hackathon/CodeFusion/code Fusion.jpg"],
  },
  {
    slug: "hackatronics",
    name: "HackTronix 1.0",
    organizer: "Sri Sairam Engineering College",
    year: "2024",
    award: "Participated",
    description: "Presented hardware-software spatial computing integration projects.",
    images: [
      "/hackathon/Hackatronics/IMG-20250423-WA0046.jpeg",
      "/hackathon/Hackatronics/IMG20250504212530.jpg",
    ],
  },
  {
    slug: "hacks24",
    name: "HackZ'24",
    organizer: "CEG Guindy",
    year: "2024",
    award: "Participated",
    description: "Developed interactive rapid-prototype software at CEG Guindy.",
    images: [
      "/hackathon/Hacks24/322f6f4b-aff0-4c1b-9263-8e55a1e01f6d.jpg",
      "/hackathon/Hacks24/ae2d1648-532f-495b-bbfb-7662b15c9906.jpg",
    ],
  },
];

export const hackathons = hackathonDetails.map((h) => ({
  name: h.name,
  organizer: h.organizer,
  year: h.year,
  award: h.award,
  slug: h.slug,
}));

export const stats = [
  { label: "Target Roles", value: "XR & GAME" },
  { label: "Core Projects", value: "6+" },
  { label: "VR Frame Target", value: "72 FPS" },
  { label: "Hackathons", value: "18" },
  { label: "Certifications", value: "12+" },
];

export const extraCurricular = [
  { domain: "Art & Drawing", activities: ["2D Game Sprites", "Chibi Gothic Art", "Digital Art", "Low Poly Art"], achievements: ["Admin @hk._.drawings", "National Art Contest Winner 2024"] },
  { domain: "Music", activities: ["Lyrics Creation", "Singing"], achievements: [] },
  { domain: "Chess", activities: ["1000 rated on chess.com"], achievements: [] },
  { domain: "Badminton", activities: ["Club player — passionate hobby"], achievements: ["3rd in Nationals"] },
];

export const projectCategories = [
  "All",
  "XR / VR",
  "AR",
  "Game Development",
  "Simulation",
  "AI / Computer Vision",
  "3D Development",
  "Dev Tools",
];

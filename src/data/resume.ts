export const personalInfo = {
  name: "Hari Krishnan C",
  title: "XR DEVELOPER | GAME DEVELOPER | IMMERSIVE TECHNOLOGY ENGINEER",
  tagline: "XR and Game Developer building immersive AR/VR experiences, interactive gameplay, spatial applications and real-time simulations using Unity, WebXR and intelligent technologies.",
  headline: "Engineering Immersive Worlds, Interactive Games and Spatial Experiences.",
  roles: [
    "XR Developer",
    "Game Developer",
    "Immersive Technology Engineer",
    "Gameplay Programmer",
    "Spatial Computing Developer",
  ],
  email: "harikrishnanofficialdev@gmail.com",
  phone: "+91 9361249474",
  linkedin: "https://www.linkedin.com/in/hari-krishnan-973b36267/",
  location: "Tamil Nadu, India",
  github: "https://github.com/hkhearts",
  itch: "https://hkhearts.itch.io",
  portfolio: "https://hk-s-portfolio.vercel.app",
  youtube: "https://www.youtube.com/@mind_space_evidence",
  youtubeName: "@mind_space_evidence",
  summary: "Computer Science Engineering developer focused on XR, Game Development, Unity, immersive technologies, interactive systems and real-time 3D experiences.",
  about: "I am a Computer Science Engineering developer focused on XR, Game Development, Unity, immersive technologies, interactive systems and real-time 3D experiences. My practical background spans Unity-based 2D and 3D game development, XR applications, WebXR browser-based immersion with A-Frame, dual-mode AR architectures fusing marker-based tracking with AR Foundation spatial mapping, VR simulations on Meta Quest hardware using Meta XR SDK and XR Interaction Toolkit, and industrial disaster management XR simulations. I have also engineered indoor navigation systems using spatial anchoring, created real-time digital twins for home telemetry and energy systems, trained reinforcement learning agents via Unity ML-Agents, integrated computer vision models (MediaPipe, OpenCV, YOLO), and optimized game runtime through procedural generation, object culling, and procedural audio.",
};

export const education = [
  { degree: "B.E. Computer Science & Engineering", institution: "Ramco Institute of Technology", duration: "2023–2027", score: "CGPA: 8.41" },
  { degree: "Higher Secondary (12th)", institution: "Jaycees Matric Hr. Sec. School", duration: "2021–2023", score: "90%", location: "Rajapalayam" },
  { degree: "Primary (10th)", institution: "VNUAPT Mat Hr Sec School", duration: "up to 2021", score: "100%" },
];

export const roles = [
  { role: "Forward Deployed Engineer", company: "TRUSTGRID.AI", desc: "Enterprise AI solutions, digital infrastructure, web automation & serverless integrations." },
  { role: "Junior Developer", company: "4Friends", desc: "Unity game development, commercial mobile games, procedural systems & industrial XR." },
  { role: "Chief Software Architect", company: "Folonite", desc: "Component-based frontend framework (Folonite.js) & XR digital twins for neural computing." },
];

export interface AssociatedProjectLink {
  name: string;
  slug: string;
}

export interface Internship {
  title: string;
  org: string;
  employmentType?: string;
  location: string;
  from: string;
  to: string;
  mode: string;
  link?: string;
  description?: string;
  highlights?: string[];
  technologies?: string[];
  connectedProjects?: AssociatedProjectLink[];
}

export const internships: Internship[] = [
  /*
  // Commented out: TRUSTGRID.AI experience
  {
    title: "Forward Deployed Engineer",
    org: "TRUSTGRID.AI",
    employmentType: "Full-time",
    location: "Bengaluru, Karnataka, India",
    from: "Nov 2026",
    to: "Present",
    mode: "Hybrid",
    description: "Working as a Forward Deployed Engineer on AI-driven software solutions, enterprise integrations, digital infrastructure, automation and intelligent systems.",
    highlights: [
      "Engineered enterprise software solutions and digital presence infrastructure using MERN stack and serverless Vercel Functions.",
      "Built a LinkedIn lead extraction browser extension using JavaScript, Playwright, and web mining, collecting 6,438 professional leads across solar, EV, wind, and clean energy domains.",
      "Configured end-to-end JIRA automation and Google Sheets data pipelines for Virya Cleantech's digital presence with serverless deployment.",
      "Developed robust API integrations, CMS pipelines, and web automation workflows ensuring enterprise reliability and data accuracy.",
    ],
    technologies: [
      "MERN Stack", "Playwright", "Vercel Functions", "Serverless", "JavaScript", "Python", "JIRA Automation", "Google APIs", "Web Mining", "Data Pipelines"
    ],
    connectedProjects: [
      { name: "Modular Batteries", slug: "modular-batteries" },
      { name: "TyreVision", slug: "tyrevision" },
    ],
  },
  */
  {
    title: "Junior Developer",
    org: "4Friends",
    employmentType: "Studio",
    location: "Studio / Hybrid",
    from: "Jun 2025",
    to: "Jul 2026",
    mode: "Professional",
    description: "Worked as a Junior Developer on game development and interactive applications, contributing to multiple game projects, procedural systems, and gameplay architecture.",
    highlights: [
      "Auto Rickshaw Game: Engineered procedural map generation, procedural dynamic audio synthesis, and distance-based object culling in Unity/C#.",
      "Hoppy / Doodle Drive: Contributed to commercial 2D mobile game development released on Google Play Store by FourFriends Interactive.",
      "Car Washing Simulator: Developed simulation mechanics, procedural dirt masks, vertex-paint cleaning shaders, and pressurized water physics.",
      "Steam Farming Game: Contributed to 3D PC farming game systems and modeled handcrafted 3D agricultural assets in Blender.",
      "Top-Down Shooter (Shooting Shougun): Developed weapon systems (shotgun, pistol, AK-47), manual/auto firing modes, and Vulkan mobile optimization.",
      "Industrial Disaster Management XR: Developed an immersive XR hazard simulation application for industrial disaster response and emergency training.",
    ],
    technologies: [
      "Unity", "C#", "Gameplay Programming", "Procedural Generation", "Procedural Audio", "Object Culling", "3D Asset Development", "Blender", "Game Optimization", "Interactive Systems"
    ],
    connectedProjects: [
      { name: "Auto Rickshaw Game", slug: "auto-rickshaw-game" },
      { name: "Doodle Drive (Play Store)", slug: "doodle-drive" },
      { name: "Car Washing Simulator", slug: "car-washing-simulator" },
      { name: "Steam Farming Game", slug: "steam-farming-game" },
      { name: "Shooting Shougun", slug: "shooting-shougun" },
      { name: "Industrial Disaster Management XR", slug: "industrial-disaster-management-xr" },
    ],
  },
  {
    title: "XR Development Intern",
    org: "Sairam Incubator Innovation Center",
    employmentType: "Internship",
    location: "Chennai, Tamil Nadu, India",
    from: "Jun 2025",
    to: "Jul 2025",
    mode: "Offline",
    link: "/experience/Sairam/IMG_20241025_0001.pdf",
    description: "Developed immersive XR applications for Oculus Quest using Unity and modern XR development technologies with an emphasis on immersive UX and runtime efficiency.",
    highlights: [
      "Engineered Oculus Quest applications using Unity, C#, Meta XR SDK, and XR Interaction Toolkit.",
      "Developed immersive user experiences incorporating hand-tracking, spatial interaction, and responsive controller inputs.",
      "Created realistic fluid simulations for a VR Color Sorting application using Shader Graph and real-time physics.",
      "Optimized VR runtime performance, sustaining a stable 72 FPS for motion comfort and immersion.",
    ],
    technologies: [
      "Unity", "C#", "Meta XR SDK", "XR Interaction Toolkit", "Oculus Quest", "Shader Graph", "Real-Time Physics", "VR Optimization"
    ],
    connectedProjects: [
      { name: "Calm Court VR", slug: "calm-court-vr" },
      { name: "VR Cycling Experience", slug: "vr-cycling-experience" },
    ],
  },
  {
    title: "Chief Software Architect",
    org: "Folonite",
    employmentType: "Full-time",
    location: "Rajapalayam, Tamil Nadu, India",
    from: "Jun 2024",
    to: "May 2025",
    mode: "Hybrid",
    description: "Led the technical team at Folonite, heading frontend framework engineering (Folonite.js) and developing XR Digital Twin systems for Neural Computing applications.",
    highlights: [
      "Technical Leadership: Led technical direction, framework architecture, and cross-functional team coordination.",
      "Folonite.js Framework: Architected and contributed to Folonite.js, an ultra-lightweight component-based frontend development framework.",
      "XR Digital Twin Systems: Developed immersive XR Digital Twin systems for Neural Computing applications, merging spatial computing with live 3D telemetry.",
      "Interactive Systems: Engineered reactive state management, modular component lifecycles, and real-time interactive 3D data visualizations.",
    ],
    technologies: [
      "Folonite.js", "Technical Leadership", "Frontend Framework Development", "Component-Based Architecture", "XR", "Digital Twin", "Neural Computing", "Interactive 3D", "Spatial Computing", "JavaScript"
    ],
    connectedProjects: [
      { name: "Real-Time Home Digital Twin", slug: "real-time-home-digital-twin" },
      { name: "Energy Race — Digital Twin", slug: "energy-race-digital-twin" },
    ],
  },
  {
    title: "Game Developer Intern",
    org: "Magnion Technology",
    employmentType: "Internship",
    location: "Onsite",
    from: "Mar 2024",
    to: "Jul 2024",
    mode: "Offline",
    link: "/experience/Magnion/Hari Krishnan.pdf",
    description: "Developed a 2D top-down cave runner using Unity, with gameplay, animation, cave environments and cutscenes.",
    highlights: [
      "Developed 2D top-down cave runner gameplay mechanics, collision handling, and dynamic camera triggers in Unity.",
      "Created character sprites and animations using Aseprite and orchestrated in-engine cutscenes.",
      "Built the subterranean cave system and contributed to game design and narrative story writing inspired by atmospheric cave-rescue concepts.",
    ],
    technologies: [
      "Unity", "2D Game Development", "Aseprite", "2D Animation", "Cutscenes", "Game Design", "Environment Development", "Gameplay Development"
    ],
    connectedProjects: [
      { name: "2D Cave Runner", slug: "cave-runner" },
    ],
  },
];

export interface SkillCategory {
  title: string;
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "XR & Immersive Development",
    skills: ["XR", "AR", "VR", "WebXR", "Meta XR SDK", "XR Interaction Toolkit", "AR Foundation", "ARCore", "Vuforia", "Spatial Anchoring", "Spatial Computing", "A-Frame"],
  },
  {
    title: "Game Development",
    skills: ["Unity", "C#", "Gameplay Programming", "Game Mechanics", "Game Physics", "Collision Systems", "Animation", "2D Game Development", "3D Game Development", "Game Optimization", "Procedural Systems", "Real-Time Simulation", "Mobile Game Optimization"],
  },
  {
    title: "Game Systems & Optimization",
    skills: ["Procedural Map Generation", "Procedural Audio", "Object Culling", "AI Navigation", "Autonomous Agents", "Real-Time Physics", "Interactive Systems", "Gameplay Systems"],
  },
  {
    title: "3D Development",
    skills: ["Blender", "3D Environment Design", "Real-Time Rendering", "Animation", "Rigging", "3D Asset Creation", "SketchUp Pro"],
  },
  {
    title: "AI & Computer Vision",
    skills: ["Unity ML-Agents", "Reinforcement Learning", "OpenCV", "MediaPipe", "Computer Vision", "AI-Driven Navigation", "Behavioral Systems", "YOLO", "ONNX"],
  },
  {
    title: "Digital Twin & Intelligent Systems",
    skills: ["Digital Twin", "Real-Time Data", "Simulation", "Data Visualization", "AI", "Optimization", "Intelligent Systems", "Energy Systems"],
  },
  {
    title: "Programming Languages",
    skills: ["C#", "C++", "Python", "Java", "Lua", "JavaScript", "SQL"],
  },
  {
    title: "Development Tools",
    skills: ["Unity", "Blender", "Aseprite", "Figma", "GIMP", "GitHub", "Visual Studio", "Meta Quest 3", "SQLite"],
  },
  {
    title: "Web & Software Engineering",
    skills: ["React", "Node.js", "FastAPI", "REST APIs", "MERN", "Serverless", "MongoDB", "Redis", "Web Automation", "Playwright", "API Integration"],
  },
];

export const coreSkills = [
  "Unity", "C#", "Meta XR SDK", "XR Interaction Toolkit", "AR Foundation", "ARCore", "Vuforia", "WebXR", "A-Frame",
  "Gameplay Programming", "Game Mechanics", "Physics Systems", "Collision Systems", "Animation", "Mobile Game Optimization",
  "Procedural Map Generation", "Procedural Audio", "Object Culling", "Spatial Anchoring", "Spatial Computing",
  "Blender", "3D Environment Design", "Real-Time Rendering",
  "Digital Twin", "Real-Time Data", "Simulation", "Data Visualization",
  "Reinforcement Learning", "Unity ML-Agents", "Computer Vision", "OpenCV", "MediaPipe", "YOLO",
  "C++", "Python", "FastAPI", "React", "Meta Quest 3", "GitHub",
];

export interface Project {
  name: string;
  description: string;
  tech: string;
  year: string;
  category: string;
  repo?: string;
  itch?: string;
  playStore?: string;
  steam?: string;
  demo?: string;
  slug: string;
  images?: string[];
  highlights?: string[];
  associatedOrg?: string;
  associatedOrgUrl?: string;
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
    associatedOrg: "Sairam Incubator",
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
    category: "AR",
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
    name: "Doodle Drive",
    description: "A fast-paced 2D commercial mobile driving game released on the Google Play Store by FourFriends Interactive, featuring responsive touch controls, physics-based obstacle navigation, and engaging gameplay.",
    tech: "Unity 2D, C#, Mobile Optimization, 2D Physics, Play Store Deployment",
    year: "2025–2026",
    category: "Game Development",
    playStore: "https://play.google.com/store/apps/details?id=com.FourFriendsInteractive.DoodleDrive&pcampaignid=web_share",
    slug: "doodle-drive",
    associatedOrg: "4Friends",
    highlights: [
      "Contributed to core 2D gameplay programming and responsive touch-based steering mechanics.",
      "Engineered dynamic obstacle generation and progressive difficulty scaling.",
      "Optimized 2D physics collision passes and memory overhead for broad Android device support.",
      "Commercial release published on Google Play Store under FourFriends Interactive.",
    ],
  },
  {
    name: "Industrial Disaster Management XR",
    description: "An industrial XR immersive simulation application designed for disaster management, hazard preparedness, and procedural emergency response training.",
    tech: "Unity 3D, Meta XR SDK, XR Interaction Toolkit, Real-Time 3D, Hazard Simulation",
    year: "2026",
    category: "Simulation",
    slug: "industrial-disaster-management-xr",
    associatedOrg: "4Friends",
    highlights: [
      "Engineered an interactive 3D industrial facility environment with realistic hazard zones and safety protocols.",
      "Developed spatial interaction systems allowing trainees to inspect equipment and operate emergency controls in VR.",
      "Implemented procedural hazard event timelines for disaster management simulations.",
      "Structured real-time training evaluation with instant spatial feedback for industrial safety workflows.",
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
  {
    name: "WebXR Boxing Experience",
    description: "An interactive browser-based virtual reality boxing game developed with WebXR and A-Frame, featuring responsive glove tracking, dynamic opponent state machines, and spatial sound.",
    tech: "WebXR, A-Frame, JavaScript, 3D Spatial Audio, VR Controllers",
    year: "2026",
    category: "WebXR",
    slug: "webxr-boxing-experience",
    highlights: [
      "Architected a WebXR VR experience running natively in WebXR-supported browsers without client installation.",
      "Implemented A-Frame punch hitboxes, spatial glove tracking, and dynamic defensive reaction timers.",
      "Developed an interactive 3D boxing ring environment with spatialized 3D audio feedback.",
      "Engineered companion AR visualization framework for browser-based interactive 3D viewing.",
    ],
  },
];

export const allProjects: Project[] = [
  ...flagshipProjects,
  {
    name: "Auto Rickshaw Game",
    description: "An interactive 3D simulation game featuring procedural road and map generation, procedural dynamic audio synthesis, and aggressive object culling optimization.",
    tech: "Unity 3D, C#, Procedural Map Generation, Procedural Audio, Object Culling",
    year: "2025–2026",
    category: "Game Development",
    slug: "auto-rickshaw-game",
    associatedOrg: "4Friends",
    highlights: [
      "Architected procedural map generation algorithms dynamically stitching urban roadways and obstacles.",
      "Engineered procedural audio generation synthesizing motor RPM and environment soundscapes.",
      "Implemented distance-based object culling and geometry batching to ensure high framerates.",
      "Developed responsive auto rickshaw vehicle physics with tuned center of mass and suspension.",
    ],
  },
  {
    name: "Shooting Shougun",
    description: "A fast-paced top-down wave shooter game featuring multiple progressive levels, enemy waves, weapon systems, and mobile graphics optimization.",
    tech: "Unity 3D, C#, Vulkan Graphics, Mobile Culling, Real-time Combat",
    year: "Jan 2026",
    category: "Game Development",
    slug: "shooting-shougun",
    associatedOrg: "4Friends",
    highlights: [
      "Developed a fast-paced top-down shooter with multiple progressive levels and enemy spawn waves.",
      "Designed modular weapon systems (shotgun, pistol, AK-47) with manual and automatic firing modes.",
      "Optimized performance using Vulkan graphics APIs and frustum/distance object culling.",
      "Constructed modular state-machine AI for swarming and ranged enemy behaviors.",
    ],
  },
  {
    name: "VR Cycling Experience",
    description: "An immersive virtual reality cycling simulation providing authentic first-person locomotion, panoramic terrain rendering, and interactive speed feedback.",
    tech: "Unity, Meta Quest, VR Locomotion, Real-Time 3D, Simulation Physics",
    year: "2026",
    category: "XR / VR",
    slug: "vr-cycling-experience",
    associatedOrg: "Sairam Incubator",
    highlights: [
      "Developed VR cycling mechanics simulating momentum, handlebar steering, and incline deceleration.",
      "Constructed scenic 3D trail environments optimized for standalone Meta Quest hardware.",
      "Integrated comfort-mode field-of-view vignetting to minimize simulation discomfort.",
    ],
  },
  {
    name: "Indoor Navigation — Spatial Anchoring",
    description: "An augmented reality spatial computing navigation system leveraging persistent spatial anchors and real-time pathfinding to guide users across indoor facilities.",
    tech: "Unity, AR Foundation, Spatial Anchoring, ARCore, Pathfinding Algorithms",
    year: "2025–2026",
    category: "XR / VR",
    slug: "indoor-navigation-spatial-anchors",
    associatedOrg: "RIT XR R&D Center",
    associatedOrgUrl: "https://hkhearts.github.io/RIT-XR-R-D-Center/",
    highlights: [
      "Engineered spatial anchor persistence allowing virtual directional arrows to stay fixed across sessions.",
      "Developed 3D pathfinding generating shortest-path chevron navigation paths through corridors.",
      "Designed spatial UI overlays showing room destinations, distance meters, and landmark tags.",
    ],
  },
  {
    name: "RIT WebXR Campus Tour",
    description: "A comprehensive, browser-based WebXR campus tour for Ramco Institute of Technology enabling prospective students and visitors to interactively explore academic blocks in 3D.",
    tech: "WebXR, Three.js, A-Frame, 3D Campus Modeling, Spatial Navigation",
    year: "2025–2026",
    category: "WebXR",
    slug: "rit-webxr-tour",
    associatedOrg: "RIT XR R&D Center",
    associatedOrgUrl: "https://hkhearts.github.io/RIT-XR-R-D-Center/",
    demo: "https://hkhearts.github.io/RIT-XR-R-D-Center/",
    highlights: [
      "Developed an interactive 3D virtual campus model accessible directly in modern web browsers.",
      "Constructed spatial hotspots and information overlays for academic departments, labs, and facilities.",
      "Optimized 3D geometry and WebGL textures for fast loading and low bandwidth consumption.",
    ],
  },
  {
    name: "Unity Indoor Navigation System",
    description: "A real-time 3D indoor navigation application engineered in Unity, utilizing architectural spatial models and dynamic A* pathfinding for multi-floor wayfinding.",
    tech: "Unity, C#, A* Pathfinding, 3D Environment Design, Spatial Navigation",
    year: "2025",
    category: "Game Development",
    slug: "unity-indoor-navigation",
    associatedOrg: "RIT XR R&D Center",
    associatedOrgUrl: "https://hkhearts.github.io/RIT-XR-R-D-Center/",
    highlights: [
      "Engineered multi-floor indoor navigation with dynamic floor transitions and waypoint graphs.",
      "Implemented A* algorithm customized for indoor architectural obstacles and stairwells.",
      "Constructed real-time top-down and first-person camera views for intuitive spatial orientation.",
    ],
  },
  {
    name: "Real-Time Home Digital Twin",
    description: "A real-time 3D digital twin of a residential environment fed by real-time sensor and environmental telemetry, delivering spatial data visualization and interactive room monitoring.",
    tech: "Unity, Real-Time Data Integration, Digital Twin, 3D Modeling, Data Visualization",
    year: "2025–2026",
    category: "Digital Twin",
    slug: "real-time-home-digital-twin",
    highlights: [
      "Modeled an authentic 3D spatial replica of the home environment in Blender and Unity.",
      "Connected real-time live data feeds to trigger dynamic lighting, temperature, and status updates.",
      "Created an interactive 3D inspector allowing users to click rooms and inspect telemetry parameters.",
    ],
  },
  {
    name: "Energy Race — Digital Twin",
    description: "A digital twin and real-time intelligent simulation platform modeling energy consumption, dynamic resource distribution, and load optimization across active systems.",
    tech: "Digital Twin, Energy Systems, Real-Time Simulation, Data Visualization, Intelligent Optimization",
    year: "2025–2026",
    category: "Digital Twin",
    slug: "energy-race-digital-twin",
    highlights: [
      "Architected a digital twin pipeline visualizing live power draw and energy race dynamics.",
      "Simulated real-time load balancing and automated optimization algorithms.",
      "Integrated 3D visual meters and interactive spatial graphs displaying consumption telemetry.",
    ],
  },
  {
    name: "Car Washing Simulator",
    description: "A physics-based simulation game developed in Unity featuring interactive dirt removal, pressurized water physics, and rewarding detailing mechanics.",
    tech: "Unity, C#, Particle Systems, Surface Shaders, Simulation Mechanics",
    year: "2025–2026",
    category: "Simulation",
    slug: "car-washing-simulator",
    associatedOrg: "4Friends",
    highlights: [
      "Implemented procedural dirt masks and dynamic surface cleaning shaders using vertex paints.",
      "Engineered particle-based water spray mechanics with distance-dependent washing force.",
      "Constructed progression cycles and vehicle inspection checklists.",
    ],
  },
  {
    name: "Steam Farming Game",
    description: "A 3D farming game developed for Steam featuring crop growth cycles, terrain management, and handcrafted 3D agricultural props and character models.",
    tech: "Unity 3D, C#, Blender 3D, Steam Pipeline, Agriculture Simulation",
    year: "2025–2026",
    category: "Game Development",
    slug: "steam-farming-game",
    associatedOrg: "4Friends",
    highlights: [
      "Developed procedural crop lifecycle state machines from seedling to harvest.",
      "Modeled 3D agricultural tools, buildings, and environmental props in Blender.",
      "Built inventory management, soil grid tiling, and atmospheric time-of-day lighting cycles.",
    ],
  },
  {
    name: "2D Cave Runner",
    description: "A 2D top-down atmospheric cave runner platformer developed in Unity with custom Aseprite sprite art, environmental cutscenes, and narrative rescue mechanics.",
    tech: "Unity 2D, C#, Aseprite, 2D Animation, Cutscenes",
    year: "2024",
    category: "Game Development",
    slug: "cave-runner",
    associatedOrg: "Magnion Technology",
    highlights: [
      "Engineered top-down 2D player mobility and collision systems for narrow cavern navigation.",
      "Designed pixel art sprites, animation loops, and atmospheric cutscenes using Aseprite.",
      "Contributed to subterranean rescue game design and level pacing.",
    ],
  },
  {
    name: "Modular Batteries",
    description: "A local-first, multi-agent desktop workspace featuring planner, researcher, coder, and summarizer roles with plug-and-play model routing.",
    tech: "Ollama, OpenCode, Mojo/MAX, C#, Avalonia, FastAPI",
    year: "2025–2026",
    category: "AI / Intelligent Systems",
    repo: "https://github.com/hkhearts/Modular_Batteries",
    demo: "https://youtu.be/beIcGMjIaBo",
    slug: "modular-batteries",
    highlights: [
      "Architected local-first multi-agent orchestration for zero-cloud latency execution.",
      "Engineered plug-and-play routing between Ollama, local models, and specialized backends.",
      "Built desktop GUI with C# and Avalonia backed by asynchronous FastAPI microservices.",
    ],
  },
  {
    name: "CrowdLens",
    description: "A real-time computer vision crowd intelligence system utilizing YOLO11/YOLOv8, DBSCAN clustering, and CSRNet to calculate Stampede Risk Index with privacy-aware face blurring.",
    tech: "YOLO11, YOLOv8, OpenCV, DBSCAN, CSRNet, Optical Flow, Python",
    year: "2025",
    category: "AI / Intelligent Systems",
    slug: "crowdlens",
    highlights: [
      "Implemented CSRNet density estimation and YOLO object detection for crowd monitoring.",
      "Calculated Stampede Risk Index using Optical Flow velocity divergence and DBSCAN spatial clusters.",
      "Engineered automated privacy-preserving face blurring on live edge video streams.",
    ],
  },
  {
    name: "TyreVision",
    description: "A fleet tyre intelligence platform utilizing deep learning vision models to diagnose tyre wear, damage, health scores, and predictive maintenance recommendations.",
    tech: "EfficientNet-B3, ResNet-18, ONNX, FastAPI, React",
    year: "2025",
    category: "AI / Intelligent Systems",
    repo: "https://github.com/hkhearts/TyreVision",
    demo: "https://tyre-vision.vercel.app",
    slug: "tyrevision",
    highlights: [
      "Trained EfficientNet-B3 and ResNet-18 classifiers for tread wear and sidewall damage detection.",
      "Deployed inference models via ONNX Runtime and FastAPI for low-latency scoring.",
      "Built responsive analytical dashboard providing maintenance triage and actionable fleet metrics.",
    ],
  },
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
    demo: "https://hkhearts.github.io/RIT-XR-R-D-Center/",
    slug: "rit-tour",
    associatedOrg: "RIT XR R&D Center",
    associatedOrgUrl: "https://hkhearts.github.io/RIT-XR-R-D-Center/",
    highlights: [
      "Built immersive interactive 360-degree tour nodes and 3D spatial points of interest.",
      "Implemented campus wayfinding and architectural hotspot overlays.",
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
  {
    name: "Seven Segment Display AI",
    description: "Computer vision deep learning model detecting and reading numeric readings from industrial seven-segment displays in real time.",
    tech: "YOLO, OpenCV, Python",
    year: "2025",
    category: "AI / Intelligent Systems",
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
    category: "AI / Intelligent Systems",
    slug: "cctv-ai",
    highlights: [
      "Implemented background subtraction and contour tracking for real-time video feeds.",
      "Engineered automated perimeter alerts with minimal computational latency.",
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
  { label: "Total Projects", value: "30+" },
  { label: "Studio & Internships", value: "1 Year+" },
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
  "WebXR",
  "Game Development",
  "Simulation",
  "Digital Twin",
  "AI / Intelligent Systems",
  "3D Development",
  "Dev Tools",
];

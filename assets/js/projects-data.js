/**
 * Pinjala Hemachandra — Portfolio Selected Projects Data
 * Centralized data source for the 14 selected projects
 * Groups:
 *  - Group A: Featured Projects (1-4)
 *  - Group B: Additional Software Projects (5-10)
 *  - Group C: Academic Programming Projects (11-12)
 *  - Group D: Hardware & Embedded Systems (13-14)
 */

const projectsData = [
  // ─── GROUP A: FEATURED PROJECTS (1–4) ──────────────────────────────────
  {
    id: "lifelink",
    order: 1,
    title: "LifeLink",
    fullTitle: "LifeLink — Emergency Blood & Donor Management Platform",
    category: "Full-Stack Development · Healthcare Technology",
    group: "featured",
    groupName: "Group A — Featured Projects",
    filterCategories: ["all", "featured", "fullstack", "mobile-web"],
    status: "Deployed",
    statusClass: "status-deployed",
    description: "A full-stack emergency blood management platform connecting donors, hospitals, blood banks, and administrators to streamline critical blood requests and inventory coordination.",
    lead: "Connecting volunteer donors, hospitals, and blood banks during critical medical emergencies.",
    highlights: [
      "Four role-based portals (Donors, Verified Hospitals, Blood Banks, Admin)",
      "Prioritized emergency requests (CRITICAL, URGENT, NORMAL)",
      "Donor eligibility validation enforcing recovery intervals (Whole Blood 90d, Platelets 7d, Plasma 28d)",
      "Explainable donor matching algorithm with geospatial radius filtering",
      "Interactive Leaflet mapping for regional donor discovery",
      "Blood inventory reservations with automated TTL expiry",
      "Administrative licensing approval and audit logging"
    ],
    technologies: ["React.js", "Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "JWT", "Leaflet"],
    image: "assets/projects/lifelink-live.png",
    fallbackImage: "assets/projects/lifelink-preview.png",
    githubUrl: "https://github.com/hemu1196/LifeLink",
    liveUrl: "https://lifelink-theta-sand.vercel.app/",
    hasLiveDemo: true,
    details: {
      problem: "Trauma centers and regional hospitals frequently face severe delays locating compatible, verified blood donors during emergency transfusions.",
      solution: "Engineered an integrated healthcare coordination hub enforcing component-specific medical recovery intervals, geospatial donor matching, and real-time blood bank inventory hold workflows.",
      contribution: "Architected the full-stack system, designed the PostgreSQL schema using SQLAlchemy 2.0 ORM, built FastAPI REST endpoints, and implemented Argon2id hashing and JWT role guards.",
      architecture: "Decoupled 3-Tier Architecture: React 18 SPA + FastAPI Python backend + PostgreSQL 16 database with Alembic migrations and Leaflet mapping.",
      challenges: "Enforcing complex clinical donor eligibility rules across whole blood, platelets, and plasma while preventing double-reservation of critical blood units across simultaneous emergency hospital requests."
    }
  },
  {
    id: "agentic-ai",
    order: 2,
    title: "Agentic AI Safety Monitoring",
    fullTitle: "Agentic AI Safety Monitoring with Construction Risk Analytics",
    category: "AI/ML · Computer Vision · Internship Project",
    group: "featured",
    groupName: "Group A — Featured Projects",
    associatedExperience: "Infosys Springboard Internship 7.0 (Team Lead & Full-Stack AI Engineer)",
    filterCategories: ["all", "featured", "ai-ml", "fullstack"],
    status: "Internship Project",
    statusClass: "status-internship",
    description: "A construction safety monitoring platform integrating computer vision, Agentic AI workflows, risk assessment, incident management, and interactive 3D digital twin visualization.",
    lead: "Autonomous hazard auditing, PPE compliance verification, and 3D digital twin telemetry for construction sites.",
    highlights: [
      "Real-time PPE compliance auditing (Hardhats, High-Vis Vests)",
      "Security gate barrier arm automation (Pass/Block with siren alerts)",
      "Closed-loop corrective action pipeline (OPEN → IN PROGRESS → RESOLVED → VERIFIED)",
      "Dynamic multi-factor risk scoring across 7 designated site hazard zones",
      "Autonomous inspection drone (DRONE-01) waypoint telemetry stream",
      "Unreal Engine 5.3+ C++ 3D Digital Twin with 60 FPS asynchronous telemetry sync",
      "26 role-based dashboard pages across Site Admin and Field Workers"
    ],
    technologies: ["Python", "OpenCV", "FastAPI", "React.js", "TypeScript", "Agentic AI", "Unreal Engine 5"],
    image: "assets/projects/agentic-ai-live.png",
    fallbackImage: "assets/projects/construction-preview.png",
    githubUrl: "https://github.com/hemu1196/Agentic-AI-Safety-Monitoring",
    liveUrl: "https://agentic-ai-safety-monitoring.vercel.app/",
    hasLiveDemo: true,
    details: {
      problem: "Manual construction site inspections are intermittent and reactive, leading to unmonitored OSHA violations and fatal on-site accidents.",
      solution: "A 4-tier cyber-physical command system pairing OpenCV computer vision PPE compliance auditing with an Unreal Engine 5 3D digital twin and automated gate locks.",
      contribution: "Led the internship team as Full-Stack AI Engineer; built the FastAPI REST microservices (16+ endpoints), JWT/Bcrypt worker authentication, security gate clearance logic, and React TypeScript command interfaces.",
      architecture: "4-Tier Microservices: Unreal Engine 5.3 C++ Twin (Dual Data Provider Pattern) + FastAPI REST Backend (SQLAlchemy 2.0) + React 19 Command Center + Streamlit Risk Analytics Hub.",
      challenges: "Decoupling 3D rendering in Unreal Engine 5 from REST polling latency to sustain 60 FPS, solved via the Dual Data Provider Pattern (IDataProviderInterface)."
    }
  },
  {
    id: "fraudshield",
    order: 3,
    title: "FraudShield",
    fullTitle: "FraudShield – Real-Time Transaction Fraud Detection System",
    category: "Java · Data Structures & Algorithms · FinTech",
    group: "featured",
    groupName: "Group A — Featured Projects",
    filterCategories: ["all", "featured", "java-dsa"],
    status: "In Development",
    statusClass: "status-dev",
    description: "A financial transaction risk analysis application designed to identify potentially suspicious activities through synthetic transaction monitoring, Java-based algorithms, and explainable risk scoring.",
    lead: "High-throughput algorithmic transaction evaluation using classic computer science data structures.",
    highlights: [
      "Hash-based duplicate transaction detection (O(1) lookup)",
      "Sliding Window algorithms for real-time velocity monitoring",
      "Customer behavioral profiling and spending threshold anomaly detection",
      "Graph-based fraud network detection using BFS and DFS traversals",
      "Directed cycle detection for uncovering mule-account laundering rings",
      "Priority Queue-based alert triaging and risk scoring",
      "Web-based risk investigation console with synthetic payment datasets"
    ],
    technologies: ["Java", "Spring Boot", "Apache Kafka", "Redis", "PostgreSQL", "React.js", "Docker"],
    image: "assets/projects/fraudshield-live.png",
    githubUrl: "https://github.com/hemu1196/FraudShield",
    liveUrl: "https://fraudshield-topaz.vercel.app/login",
    hasLiveDemo: true,
    details: {
      problem: "Rapid payment velocity and layered laundering schemes evade conventional relational database checks without real-time algorithmic inspection.",
      solution: "Applying foundational Data Structures and Algorithms (Sliding Window, Directed Graph Traversal, Priority Queues) to evaluate transaction streams with explainable risk scoring.",
      contribution: "Architected the algorithmic risk evaluation pipeline in Java, defined synthetic transaction schemas, and built the initial web investigation interface.",
      architecture: "Event-driven architecture: Event stream ingestion pipeline evaluating transactions across Sliding Window caches and account graph models.",
      challenges: "Designing directed graph cycle detection to spot account layering rings without incurring exponential latency overhead on high-volume synthetic event streams."
    }
  },
  {
    id: "medguard",
    order: 4,
    title: "MEDGUARD",
    fullTitle: "MEDGUARD — Healthcare & Emergency Assistance Application (Android & Web)",
    category: "Mobile Application Development · Healthcare Technology",
    platforms: "Android & Web",
    group: "featured",
    groupName: "Group A — Featured Projects",
    filterCategories: ["all", "featured", "mobile-web", "ai-ml"],
    status: "Deployed",
    statusClass: "status-deployed",
    description: "A cross-platform healthcare application integrating emergency assistance, AI-supported health guidance, nearby hospital discovery, digital health records, medication reminders, and personal wellness management.",
    lead: "Cross-platform health companion providing emergency SOS, spatial hospital discovery, and clinical guidance.",
    highlights: [
      "One-touch Emergency SOS with GPS coordinate broadcasting and emergency dispatch",
      "Nearby hospital discovery within 5 km using Overpass API & OpenStreetMap",
      "Clinical triage assistant powered by Google Gemini 1.5 Flash with red-flag detection",
      "Secure Health Vault for medical report PDFs using MongoDB GridFS",
      "Background exact medication alarms and stock inventory tracking",
      "Doctor appointment scheduling with generated PDF confirmation slips",
      "Personal wellness metrics tracker (hydration logs, BMI calculator, vitals)"
    ],
    technologies: ["Flutter", "Dart", "Node.js", "Express.js", "MongoDB Atlas", "Gemini AI", "REST APIs", "OpenStreetMap"],
    image: "assets/projects/medguard-dashboard.png",
    githubUrl: "https://github.com/hemu1196/MedGuard",
    liveUrl: "https://medguard-bice.vercel.app/#/login",
    hasLiveDemo: true,
    details: {
      problem: "Emergency situations demand immediate access to nearby clinical care, medical records, and triage advice, which are typically scattered across unconnected tools.",
      solution: "A unified cross-platform Flutter mobile and web system backed by Node.js, Express, and MongoDB GridFS for secure document storage and spatial hospital discovery.",
      contribution: "Developed the complete Flutter UI, configured the Gemini 1.5 Flash triage integration with medical emergency guardrails, and built the Express.js proxy with 15-minute caching for OpenStreetMap Overpass queries.",
      architecture: "Full-Stack Mobile Architecture: Flutter 3 (Dart) + Express.js backend API + MongoDB Atlas GridFS storage + Google Gemini AI.",
      challenges: "Integrating exact alarm scheduling on Android without battery-optimization drops and handling Overpass API rate limits via backend proxy caching."
    }
  },

  // ─── GROUP B: ADDITIONAL SOFTWARE PROJECTS (5–10) ──────────────────────
  {
    id: "fixnora",
    order: 5,
    title: "FixNora",
    fullTitle: "FixNora – Doorstep Repair & Service Marketplace",
    category: "Mobile & Web · Service Utility",
    group: "software",
    groupName: "Group B — Additional Software Projects",
    filterCategories: ["all", "mobile-web"],
    status: "In Development",
    statusClass: "status-dev",
    description: "A service marketplace designed to connect customers with technicians for electronics, appliance repairs, and home maintenance services.",
    lead: "Connecting homeowners with verified repair technicians through service booking and tracking.",
    highlights: [
      "Customer booking and service categorization",
      "Technician profile management and assignment",
      "Order status tracking lifecycle",
      "Cross-platform responsive design"
    ],
    technologies: ["Flutter", "Dart", "Node.js", "Express.js", "MongoDB"],
    image: "assets/projects/fixnora-cover.svg",
    githubUrl: "https://github.com/hemu1196/FixNora",
    liveUrl: "https://fixnora-web.vercel.app/",
    hasLiveDemo: false,
    details: {
      problem: "Homeowners struggle to find reliable, verified repair technicians for household electronics and appliances on short notice.",
      solution: "Building a doorstep repair marketplace enabling customers to browse cataloged services, request visits, and track service status.",
      contribution: "Structuring the cross-platform application architecture, schema design, and service booking state management.",
      architecture: "Client-server architecture with Flutter frontends and Node.js REST API services.",
      challenges: "Designing multi-role state transitions between customer bookings, technician dispatching, and administrative completion."
    }
  },
  {
    id: "eventhub",
    order: 6,
    title: "EventHub",
    fullTitle: "EventHub — Event Registration & Management Platform",
    category: "Full-Stack Development · Web Application",
    group: "software",
    groupName: "Group B — Additional Software Projects",
    associatedExperience: "Developed during Futureex.ai internship in association with LaunchED Global",
    filterCategories: ["all", "fullstack", "mobile-web"],
    status: "Deployed",
    statusClass: "status-deployed",
    description: "A web application supporting event discovery, registration, digital ticket generation, and administrative event management.",
    lead: "Campus event discovery and registration portal featuring instant printable QR passes.",
    highlights: [
      "Dual mode: Instant offline demo or live Supabase cloud sync",
      "Instant client-side PDF ticket generation with QR code canvas",
      "Real-time debounced search and category filtering",
      "Protected administrator portal for participant management"
    ],
    technologies: ["React.js", "JavaScript", "Tailwind CSS", "Supabase", "jsPDF"],
    image: "assets/projects/eventhub-live.png",
    fallbackImage: "assets/projects/eventhub-preview.png",
    githubUrl: "https://github.com/hemu1196/eventHub",
    liveUrl: "https://event-hub-eight-tau.vercel.app/",
    hasLiveDemo: true,
    details: {
      problem: "College event organizers often rely on slow, manual Google Forms with delayed ticket distribution and fragmented attendee tracking.",
      solution: "Built a responsive React web platform featuring automated PDF pass compilation with QR identification and live PostgreSQL storage via Supabase.",
      contribution: "Developed the frontend components, ticketing pipeline using jsPDF/html2canvas, and configured Supabase Row Level Security (RLS) tables.",
      architecture: "React 19 SPA + Vite + Tailwind CSS v4 + Supabase PostgreSQL backend with Row Level Security.",
      challenges: "Generating high-resolution printable PDF event passes directly in the browser while maintaining fast client performance across mobile viewports."
    }
  },
  {
    id: "netwalk",
    order: 7,
    title: "Netwalk",
    fullTitle: "Netwalk — Graph Algorithms & Intelligent Puzzle Solver",
    category: "Algorithms & DSA · Computer Science",
    group: "software",
    groupName: "Group B — Additional Software Projects",
    filterCategories: ["all", "java-dsa", "academic"],
    status: "Live Demo",
    statusClass: "status-deployed",
    description: "An interactive graph-based puzzle application exploring spanning trees, graph traversal, puzzle generation, intelligent solving techniques, and algorithm performance.",
    lead: "Interactive puzzle platform modeling networks as acyclic spanning trees with automated AI solvers.",
    highlights: [
      "Spanning tree maze generation via Kruskal's (DSU) and Prim's (Min-Heap)",
      "BFS wavefront power-flow simulation and DFS cycle detection",
      "Three AI solver agents: Greedy Degree, BFS Lookahead, and Backtracking CSP",
      "Empirical benchmark laboratory measuring runtime performance across board sizes"
    ],
    technologies: ["Python", "Streamlit", "Graph Algorithms", "DSA"],
    image: "assets/projects/netwalk-live.png",
    fallbackImage: "assets/projects/netwalk-preview.png",
    githubUrl: "https://github.com/hemu1196/netwalk-puzzle-game",
    liveUrl: "https://netwalk-puzzle-game-88ztjtmeungsuvy6n4f9fc.streamlit.app/",
    hasLiveDemo: true,
    details: {
      problem: "Visualizing and understanding abstract graph theory algorithms like minimum spanning trees and state-space lookahead in real time.",
      solution: "An interactive puzzle game translating graph traversal into a circuit connection challenge, complete with comparative AI solver benchmarks.",
      contribution: "Implemented Disjoint Set Union with rank and path compression, Prim's min-heap generator, BFS wavefront flow, and the Streamlit UI.",
      architecture: "Python 3 algorithmic core + Streamlit interactive web dashboard + custom glowing SVG vector board component.",
      challenges: "Ensuring randomly generated board rotations always preserved at least one valid Hamiltonian/spanning tree path back to the central power root."
    }
  },
  {
    id: "expensia",
    order: 8,
    title: "Expensia",
    fullTitle: "Expensia — Expense Management & Invoice Generator",
    category: "FinTech · Offline-First PWA",
    group: "software",
    groupName: "Group B — Additional Software Projects",
    filterCategories: ["all", "fullstack", "mobile-web"],
    status: "Deployed",
    statusClass: "status-deployed",
    description: "An offline-first expense tracking and invoice generation application supporting expense management, GST invoices, local data storage, and printable financial records.",
    lead: "Zero-dependency financial tracking PWA with multi-tab state sync and Indian numbering invoice generation.",
    highlights: [
      "Zero external npm dependencies and zero build step requirements",
      "Single source of truth store persisted to IndexedDB with localStorage fallback",
      "BroadcastChannel API for instant multi-tab state synchronization",
      "Two-pane live A4 GST invoice designer with Indian number-to-words currency conversion",
      "Bulk CSV drag-and-drop parsing with integer-paise financial precision"
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "IndexedDB", "Service Worker"],
    image: "assets/projects/expensia-live.png",
    githubUrl: "https://github.com/hemu1196/Monthly-Expense-Invoice-Generator",
    liveUrl: "https://expensia-gamma.vercel.app/",
    hasLiveDemo: true,
    details: {
      problem: "Small business owners need fast, offline-capable expense tracking and GST invoice creation without heavy subscriptions or data leakage to cloud servers.",
      solution: "Engineered a zero-dependency, client-only web app using browser IndexedDB and Service Worker for 100% offline privacy and instant print output.",
      contribution: "Designed the event-driven pub/sub architecture (Expensia.bus), IndexedDB storage driver, BroadcastChannel sync, and A4 print styling.",
      architecture: "Vanilla ES6+ architecture utilizing native browser APIs: IndexedDB, Service Worker (PWA), and BroadcastChannel.",
      challenges: "Preventing floating-point arithmetic errors in GST calculations, resolved by storing all transaction values in integer paise."
    }
  },
  {
    id: "medpredict",
    order: 9,
    title: "MedPredict",
    fullTitle: "MedPredict — Healthcare Insurance Cost Prediction",
    category: "Machine Learning · Clinical Analytics",
    group: "software",
    groupName: "Group B — Additional Software Projects",
    filterCategories: ["all", "ai-ml"],
    status: "Live Demo",
    statusClass: "status-deployed",
    description: "A machine learning application for exploring healthcare insurance data, comparing predictive models, estimating insurance costs, and visualizing relevant factors.",
    lead: "Clinical analytics system evaluating 23 machine learning models across 100,000 patient records.",
    highlights: [
      "Trained and evaluated on 100,000 patient records across 54 features",
      "Leakage-free preprocessing handling 30,000+ missing values with median/mode imputation",
      "7 engineered domain metrics (Lifestyle Risk Score, Hospital Utilization Score, Claim Severity)",
      "23 ML algorithms benchmarked across Regression, Classification, and Clustering",
      "Interactive Streamlit dashboard for real-time patient risk profiling"
    ],
    technologies: ["Python", "Scikit-learn", "Pandas", "NumPy", "Streamlit", "Jupyter Notebook"],
    image: "assets/projects/insurance-live.png",
    fallbackImage: "assets/projects/insurance-preview.png",
    githubUrl: "https://github.com/hemu1196/Healthcare-Insurance-Cost-Prediction",
    liveUrl: "https://healthcare-insurance-cost-prediction-mekvzuvgfimmhccezb5qjp.streamlit.app/",
    hasLiveDemo: true,
    details: {
      problem: "Healthcare insurance underwriters require objective, multi-factor clinical risk assessment rather than broad, inaccurate demographic generalizations.",
      solution: "Developed an end-to-end data pipeline benchmarking 10 regression, 10 classification, and 3 clustering models with feature engineering.",
      contribution: "Conducted exploratory data analysis in Jupyter Notebook, implemented Scikit-learn training pipelines, engineered risk scores, and built the Streamlit interface.",
      architecture: "Data Science Pipeline: Pandas/NumPy preprocessing + Scikit-learn model bundle + Streamlit interactive prediction app.",
      challenges: "Preventing data leakage between train/test splits during categorical encoding and imputation of over 30,000 missing data points."
    }
  },
  {
    id: "uniattend",
    order: 10,
    title: "UniAttend",
    fullTitle: "UniAttend — Attendance Management System",
    category: "Web Application · EdTech",
    group: "software",
    groupName: "Group B — Additional Software Projects",
    filterCategories: ["all", "mobile-web", "academic"],
    status: "Deployed",
    statusClass: "status-deployed",
    description: "A browser-based academic attendance application with teacher, student, and parent interfaces, attendance summaries, shortage alerts, and eligibility calculations.",
    lead: "Lightweight university attendance application with role-based dashboards and a 75% bunk calculator.",
    highlights: [
      "Three role dashboards: Teacher, Student, and Parent views",
      "Smart 75% Bunk/Margin Calculator estimating allowable lecture absences",
      "Automated attendance shortage warning dispatches (< 75% policy)",
      "Client-side relational database simulation via localStorage abstraction"
    ],
    technologies: ["HTML5", "CSS3", "JavaScript", "Local Storage"],
    image: "assets/projects/attendance-live.png",
    fallbackImage: "assets/projects/attendance-preview.png",
    githubUrl: "https://github.com/hemu1196/Attendance-Management-System",
    liveUrl: "https://hemu1196.github.io/Attendance-Management-System/",
    hasLiveDemo: true,
    details: {
      problem: "Students and academic faculty require immediate visibility into mandatory 75% attendance compliance to prevent exam hall-ticket debarment.",
      solution: "A client-side university portal allowing teachers to log attendance with one click, and providing students with a dynamic margin calculator.",
      contribution: "Authored the complete frontend UI, created the database persistence driver in vanilla JavaScript, and built the mathematical attendance margin formulas.",
      architecture: "Client-side architecture utilizing semantic HTML5, CSS3, and browser localStorage relational tables.",
      challenges: "Creating a reliable database simulation in client-side localStorage capable of maintaining consistent student-subject relationships across sessions."
    }
  },

  // ─── GROUP C: ACADEMIC PROGRAMMING PROJECTS (11–12) ───────────────────
  {
    id: "university-system",
    order: 11,
    title: "University Management System",
    fullTitle: "University Management System (Academic Nexus)",
    category: "Academic Programming · Enterprise Java",
    group: "academic",
    groupName: "Group C — Academic Programming Projects",
    filterCategories: ["all", "academic", "java-dsa"],
    status: "Academic Project",
    statusClass: "status-academic",
    description: "A Java-based academic management application developed to practice object-oriented programming, modular software design, business logic, and role-based academic operations.",
    lead: "Clean layered architecture demonstrating enterprise OOP principles in Java.",
    highlights: [
      "Clean Layered Architecture (Model, Repository, Service, CLI layers)",
      "Three user roles: Administrator, Faculty, and Student workflows",
      "Credit-weighted GPA calculation engine and dynamic course add/drop logic",
      "Seat capacity locking and prerequisite validation rules",
      "ANSI-colored Unicode box-drawing terminal interface"
    ],
    technologies: ["Java", "OOP", "Collections", "Layered Architecture"],
    image: "assets/projects/university-preview.png",
    githubUrl: "https://github.com/hemu1196/UniversityManagmentSystem_java",
    liveUrl: null,
    hasLiveDemo: false,
    details: {
      problem: "Practicing enterprise software engineering concepts including separation of concerns, data encapsulation, and layered architecture.",
      solution: "Designed a modular console application separating data access, business services, and terminal presentation layers.",
      contribution: "Implemented the Java class hierarchy, repository patterns, student enrollment validations, and interactive ANSI CLI.",
      architecture: "Layered OOP Architecture: Model layer (entities) -> Repository layer (in-memory data) -> Service layer (business rules) -> View layer (CLI).",
      challenges: "Implementing thread-safe seat capacity constraints and prerequisite checks during simulated concurrent student course registrations."
    }
  },
  {
    id: "hotel-system",
    order: 12,
    title: "Hotel Management System",
    fullTitle: "Hotel Management System (StayEase)",
    category: "Academic Programming · Python Core",
    group: "academic",
    groupName: "Group C — Academic Programming Projects",
    filterCategories: ["all", "academic"],
    status: "Academic Project",
    statusClass: "status-academic",
    description: "A Python-based academic programming project supporting room reservations, customer management, billing, record storage, and invoice generation.",
    lead: "Robust Python CLI reservation system with persistent CSV storage and automated PDF invoicing.",
    highlights: [
      "Room inventory allocation (Single, Double, Deluxe) with double-booking prevention",
      "Automated billing engine computing room tariffs, 18% GST, and flat service fees",
      "Persistent flat-file CSV database storage",
      "Automated ReportLab PDF receipt compilation with ASCII fallback",
      "Full unit test coverage via unittest test suites"
    ],
    technologies: ["Python", "OOP", "CSV", "ReportLab"],
    image: "assets/projects/hotel-preview.png",
    githubUrl: "https://github.com/hemu1196/Hotel_Management_System_PY",
    liveUrl: null,
    hasLiveDemo: false,
    details: {
      problem: "Applying object-oriented Python, file persistence, and automated document compilation to practical business workflows.",
      solution: "Created an object-oriented room reservation system with data validation, persistent file storage, and automated PDF invoice generation.",
      contribution: "Designed Python dataclasses, billing business logic, ReportLab PDF formatting routines, and isolated unit test suites.",
      architecture: "Object-oriented Python core with persistent CSV file storage and ReportLab document rendering.",
      challenges: "Handling dates and stay intervals cleanly to prevent overlapping room assignments while generating properly styled A4 PDF receipts."
    }
  },

  // ─── GROUP D: HARDWARE & EMBEDDED SYSTEMS PROJECTS (13–14) ────────────
  {
    id: "robotics-vehicle",
    order: 13,
    title: "Autonomous Obstacle Detection & Avoidance Robotic Vehicle",
    fullTitle: "Autonomous Obstacle Detection & Avoidance Robotic Vehicle",
    category: "Robotics & Embedded Systems",
    group: "hardware",
    groupName: "Group D — Hardware & Embedded Systems",
    filterCategories: ["all", "hardware"],
    status: "Hardware Prototype",
    statusClass: "status-hardware",
    description: "Designed and implemented an autonomous robotic vehicle using Embedded C and NodeMCU (ESP8266), integrating ultrasonic distance measurement, servo-controlled sensing, and motor control algorithms for obstacle detection and automatic navigation.",
    lead: "Autonomous robotic vehicle integrating ultrasonic sensing, servo-controlled scanning, and embedded motor control.",
    highlights: [
      "Real-time ultrasonic distance measurement",
      "Automatic obstacle detection and avoidance",
      "Servo-controlled environmental scanning",
      "Autonomous vehicle movement",
      "Embedded motor control",
      "Hardware and software integration"
    ],
    technologies: ["Embedded C", "NodeMCU (ESP8266)", "HC-SR04 Ultrasonic Sensor", "Servo Motor", "Motor Driver", "DC Motors"],
    image: "assets/projects/robotics-preview.png",
    imageAlt: "Autonomous Obstacle Detection and Avoidance Robotic Vehicle prototype with HC-SR04 ultrasonic sensor, microcontroller wiring, and four wheels",
    githubUrl: null,
    liveUrl: null,
    linkedinUrl: "https://www.linkedin.com/in/hemachandra-pinjala/overlay/1780067118822/single-media-viewer/?profileId=ACoAAFVfdugBshx7Duxd5ubSgsQwvU0ZmbjTLx4",
    linkedinPending: false,
    hasLiveDemo: false,
    details: {
      problem: "Manual navigation or remote-controlled robots are limited in dynamic environments where vehicles need to sense nearby obstacles and steer autonomously without continuous user intervention.",
      solution: "Designed and built an autonomous robotic vehicle combining an HC-SR04 ultrasonic sensor, servo-controlled scanning, motor driver circuitry, and Embedded C navigation logic on NodeMCU (ESP8266).",
      contribution: "Wrote the Embedded C control and obstacle-avoidance algorithms, interfaced the NodeMCU (ESP8266), HC-SR04 ultrasonic sensor, servo motor, and motor driver with DC motors, and tested autonomous navigation.",
      architecture: "Embedded hardware architecture: NodeMCU (ESP8266) + HC-SR04 Ultrasonic Sensor + Servo Motor -> Motor Driver -> DC Motors.",
      challenges: "Calibrating ultrasonic distance thresholds and coordinating servo scan timing with motor steering responses for smooth autonomous obstacle avoidance."
    }
  },
  {
    id: "power-generation",
    order: 14,
    title: "Footstep Power Generation System",
    fullTitle: "Smart Footstep Power Generation System Using Piezoelectric Sensors",
    category: "Embedded Systems · Sustainable Energy Harvesting",
    group: "hardware",
    groupName: "Group D — Hardware & Embedded Systems",
    filterCategories: ["all", "hardware"],
    status: "Hardware Prototype",
    statusClass: "status-hardware",
    description: "A hardware-based energy harvesting prototype inspired by Japan's experimental piezoelectric power-generating flooring technology. The system explores the conversion of mechanical pressure from human footsteps into electrical energy while integrating embedded monitoring, voltage visualization, and electrical load control.",
    lead: "Piezoelectric footstep energy harvesting prototype with real-time step counting, voltage visualization, and relay load control.",
    highlights: [
      "Footstep-based piezoelectric energy harvesting",
      "Real-time step counting",
      "Voltage monitoring",
      "LCD-based parameter visualization",
      "Relay-based electrical load control",
      "Energy storage and power management components",
      "Physical hardware prototype demonstration"
    ],
    technologies: ["Piezoelectric Sensors", "Microcontrollers", "Embedded Systems", "LCD Display", "Relay Modules", "Capacitors", "Battery", "DC Motor", "DC Fan", "Power Management Circuits"],
    technicalConcepts: [
      "Piezoelectric Effect",
      "Mechanical-to-Electrical Energy Conversion",
      "Sensor Interfacing",
      "Embedded Monitoring",
      "Electrical Load Control",
      "Hardware-Software Integration",
      "Sustainable Energy Harvesting"
    ],
    potentialApplications: [
      "Railway stations",
      "Shopping malls",
      "University campuses",
      "Pedestrian walkways",
      "Other high-footfall environments"
    ],
    image: "assets/projects/power-generation-prototype.jpg",
    imageAlt: "Physical hardware prototype of Smart Footstep Power Generation System showing piezoelectric discs, microcontroller boards, relay modules, LCD display with step count and voltage reading, capacitors, battery, DC motor, and DC fan",
    githubUrl: null,
    liveUrl: null,
    linkedinUrl: "https://www.linkedin.com/in/hemachandra-pinjala/overlay/1796407697124/single-media-viewer/?profileId=ACoAAFVfdugBshx7Duxd5ubSgsQwvU0ZmbjTLx4",
    linkedinPending: false,
    hasLiveDemo: false,
    details: {
      problem: "Mechanical energy generated through everyday pedestrian movement is generally unused. This project explores how piezoelectric technology can harvest small amounts of energy from footsteps for low-power electrical applications.",
      solution: "Developed a piezoelectric energy harvesting prototype incorporating pressure-sensitive piezoelectric discs, embedded monitoring components, electrical power management circuits, and an LCD interface for step counting and voltage monitoring.",
      contribution: "Assembled the physical hardware prototype, interfaced the piezoelectric discs, microcontroller boards, LCD display, relay modules, capacitors, battery, DC motor, and DC fan, and implemented embedded step counting and voltage visualization.",
      architecture: "Piezoelectric discs -> Power management circuits, capacitors, and battery storage -> Microcontroller monitoring & LCD display (step count & voltage) -> Relay modules controlling low-power DC motor and DC fan loads.",
      learningOutcomes: "Practical understanding of piezoelectric energy harvesting, sensor interfacing, embedded systems, voltage monitoring, electrical energy conversion, and physical prototype development. Note: The prototype demonstrates low-power energy harvesting and embedded monitoring rather than independently powering high-consumption appliances; the LCD reading shows prototype telemetry rather than independently verified power output or efficiency figures."
    }
  }
];

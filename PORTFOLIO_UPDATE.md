# 🚀 Pinjala Hemachandra — Portfolio V3.0 Upgrade Documentation

**Repository:** `hem-portfolio`  
**Local Directory:** `/Users/hemachandra/Downloads/hem-portfolio-main`  
**Live Site:** `https://hemu1196.github.io/hem-portfolio/`  
**Primary Focus:** Authentic Computer Science Undergraduate Portfolio (Preserving Visual Identity, Warm Ivory / Deep Teal / Gold Palette, and Enhancing Content & Interactivity).

---

## 📌 1. Summary of Completed Modifications

### A. Design Preservation & Visual Identity
- **Palette Preserved:** Warm Ivory (`#faf7f2`), Deep Teal (`#0d3d3a`), Forest Green (`#145c57`), Gold Accents (`#c9923a`, `#e8b060`), and Charcoal text (`#1a1410`).
- **Typography Intact:** Headings in `Cormorant Garamond`, body typography in `Cabinet Grotesk`, code and badges in `JetBrains Mono`.
- **Hero & Profile Presentation:** 
  - Preserved the dual **Professional** (default glowing orbit portrait) and **Student** (lanyard ID card) toggle.
  - Removed student registration numbers and barcode from the student ID card to protect personal identifiers.
  - Replaced inflated/unsupported visitor counters and arbitrary stats with **3 verified metrics**:
    - **7.46/10** — CGPA (5th Semester Completed)
    - **2** — Internships
    - **14** — Selected Projects
- **Navigation:**
  - Sticky nav with scroll progress bar.
  - Replaced aggressive "Hire Me" button with professional **"Let's Connect ↗"**.
  - Sections: `Home`, `About`, `Education`, `Experience`, `Projects`, `Skills`, `Certifications`, `Contact`.

---

## 🗂️ 2. Structure & Content Synchronization

1. **About Me:**
   - Updated with authentic first-person undergraduate text highlighting foundational knowledge in Java, Python, DSA, OOP, DBMS, and OS.
   - Compact details box with location (Srikalahasti, AP), university, degree, graduation (2028), languages (English, Telugu, Tamil), and verified email (`hemachandra1196@gmail.com`).
2. **Education (Clean Separated Timeline):**
   - **B.Tech CSE (2024–2028)**, Amrita Vishwa Vidyapeetham, Coimbatore | CGPA: 7.46/10 (5th Semester Completed) | CS Core: `DSA, SQL, OOP, DBMS, OS`.
   - **Class XII MPC (2022–2024)**, MGM Junior College, Srikalahasti | 96.0%.
   - **Class X SSC (2021–2022)**, MGM Educational Institutions, Srikalahasti | 97.5% | Top Rank Holder.
3. **Internships & Experience:**
   - **AI/ML Intern** at **Infosys Springboard Internship 7.0** (July 2026 – September 2026, Remote) — Completed status. Linked directly to the *Agentic AI Safety Monitoring* project.
   - **Web Development Intern** at **Futureex.ai** (April 2026 – May 2026, Remote) *in association with LaunchED Global*. Linked directly to *EventHub*. Completely removed all NASSCOM references.
   - Removed "Upcoming Software Engineering Internship" from timeline.
4. **Technical Skills:**
   - Synchronized with latest resume into clean categorical groups without fake skill percentage bars.
   - Prioritized Java, Python, DSA, SQL, and OOP visually.
5. **Technical Interests:**
   - Exactly 4 focus areas: *Software Development*, *Full-Stack Development*, *AI & Machine Learning*, and *Data Science*.
6. **Certifications & Learning:**
   - Organized into **Certifications & Courses** (Anthropic Claude Certified Architect, NPTEL Java 92% Elite+Gold, Microsoft Excel & Azure, Google/IBM GenAI, etc.) and **Virtual Job Simulations** (British Airways, Deloitte, JPMorgan Chase, Tata Group via Forage).
7. **Achievements:**
   - Prioritized NPTEL 92% Elite+Gold, CodeChef 100+ solved problems, Class X Top Rank 97.5%, and Meta Hackathon Round 1 qualification.
8. **Extra-Curricular & Beyond Academics:**
   - Documented NSS Volunteer and Team Media Member contributions.
   - Refined personal interests to 4: *Photography*, *Sketching*, *Traveling*, and *Sports* (removed Painting).
9. **Resume Integration:**
   - `View Resume` and `Download Resume` buttons link directly to local verified resume assets:
     - `assets/Pinjala_Hemachandra_Resume_Online.pdf`
     - `assets/Pinjala_Hemachandra_Resume_Print.pdf`

---

## 💻 3. The 14 Selected Projects & Architecture

Centralized in `assets/js/projects-data.js` to eliminate markup repetition and enable seamless updates:

| # | Group | Project Title | Category | Status | Live Demo |
|---|---|---|---|---|---|
| **01** | Group A (Featured) | **LifeLink** | Full-Stack · Healthcare | Deployed | [Live Demo](https://lifelink-theta-sand.vercel.app/) |
| **02** | Group A (Featured) | **Agentic AI Safety Monitoring** | AI/ML · Computer Vision · Twin | Internship Project | [Live Demo](https://agentic-ai-safety-monitoring.vercel.app/) |
| **03** | Group A (Featured) | **FraudShield** | Java · DSA · FinTech | Deployed | [Live Console](https://fraudshield-topaz.vercel.app/login) |
| **04** | Group A (Featured) | **MEDGUARD** | Mobile & Web · Healthcare | Deployed | [Live App](https://medguard-bice.vercel.app/#/login) |
| **05** | Group B (Software) | **FixNora** | Mobile & Web · Service Utility | In Development | *In Development* |
| **06** | Group B (Software) | **EventHub** | Full-Stack · Event Ticketing | Deployed | [Live Demo](https://event-hub-eight-tau.vercel.app/) |
| **07** | Group B (Software) | **Netwalk** | Algorithms & Graph Theory | Live Demo | [Live Streamlit](https://netwalk-puzzle-game-88ztjtmeungsuvy6n4f9fc.streamlit.app/) |
| **08** | Group B (Software) | **Expensia** | FinTech · Offline-First PWA | Deployed | [Live Demo](https://expensia-gamma.vercel.app/) |
| **09** | Group B (Software) | **MedPredict** | Machine Learning · Clinical | Live Demo | [Live Streamlit](https://healthcare-insurance-cost-prediction-mekvzuvgfimmhccezb5qjp.streamlit.app/) |
| **10** | Group B (Software) | **UniAttend** | EdTech · Web Application | Deployed | [Live Demo](https://hemu1196.github.io/Attendance-Management-System/) |
| **11** | Group C (Academic) | **University Management System** | Enterprise Java · Layered OOP | Academic Project | *Terminal CLI* |
| **12** | Group C (Academic) | **Hotel Management System** | Python Core · ReportLab PDF | Academic Project | *Terminal CLI* |
| **13** | Group D (Hardware) | **Obstacle Detection Vehicle Robot** | Robotics & Embedded Systems | Hardware Prototype | *LinkedIn Pending* |
| **14** | Group D (Hardware) | **Power Generation System** | Hardware Engineering & Energy | Hardware Prototype | *LinkedIn Pending* |

---

## 🛠️ 4. Interactive Features Implemented

1. **Interactive Category Filtering:**
   - Tabs: `All Projects (14)`, `Featured (4)`, `Full Stack`, `Mobile & Web`, `AI & ML`, `Java & DSA`, `Academic Projects`, and `Hardware`.
   - Dynamic counter updates and automatic group header organization.
2. **Accessible Project Details Modal:**
   - Click `View Project ↗` on any card to view a comprehensive engineering breakdown:
     - Project Overview & Core Goals
     - Problem Statement
     - Implemented Solution
     - Individual Technical Contributions
     - System Architecture
     - Key Capabilities & Algorithms
     - Technology Stack
     - Engineering Challenges & Lessons Learned
     - Direct Repository & Live Demo links
   - Fully accessible with `Escape` key close, focus restoration, backdrop dismiss, and background scroll lock (`overflow: hidden`).
3. **Real Screenshots & Fallback Handling:**
   - Replaced generic conceptual illustrations with actual live application screenshots:
     - `lifelink-live.png`
     - `agentic-ai-live.png`
     - `fraudshield-live.png`
     - `medguard-dashboard.png` (genuine Flutter Android preview)
     - `eventhub-live.png`
     - `expensia-live.png`
     - `netwalk-live.png`
     - `insurance-live.png`
     - `attendance-live.png`
     - `power-generation-prototype.jpg` (Genuine Footstep Power Generation prototype photograph)
     - `fixnora-cover.svg` (*Prototype In Development* placeholder)
   - Built-in `onerror` image fallbacks to ensure zero broken image states.

---

## 🛠️ 5. Portfolio V3.1 Incremental Update (December 2026)

1. **Autonomous Obstacle Detection & Avoidance Robotic Vehicle (Project #13):**
   - Updated title, description, key features, and verified hardware/software stack (`Embedded C`, `NodeMCU (ESP8266)`, `HC-SR04 Ultrasonic Sensor`, `Servo Motor`, `Motor Driver`, `DC Motors`).
   - Replaced pending state with an active **View LinkedIn Demo** button (`target="_blank" rel="noopener noreferrer"`) linking directly to the LinkedIn demonstration media overlay on both the card and detail modal.
2. **Smart Footstep Power Generation System Using Piezoelectric Sensors (Project #14):**
   - Updated short card title to **Footstep Power Generation System** and modal title to **Smart Footstep Power Generation System Using Piezoelectric Sensors**.
   - Replaced placeholder `power-generation-cover.svg` with the genuine hardware prototype photograph (`assets/projects/power-generation-prototype.jpg`, optimized to `1046×1400`, `300 KB`, uncropped).
   - Added detailed Problem Statement, Proposed Solution, Technical Concepts, Potential Applications, and Learning Outcomes without fabricating unverified efficiency or power metrics.
   - Activated **View LinkedIn Demo** button on both the card and detail modal with the exact LinkedIn media URL.
3. **FraudShield & FixNora Title Cleanup:**
   - Synchronized modal/full titles to **FraudShield – Real-Time Transaction Fraud Detection System** and **FixNora – Doorstep Repair & Service Marketplace** without `(In Development)` in the title text, while keeping FixNora's `In Development` status badge (FraudShield updated to `Deployed`).
   - Retained `https://fixnora-web.vercel.app/` (currently returns HTTP 404; `fixnora-cover.svg` retained until live app is deployed).
4. **Online Resume Verification & Sync:**
   - Replaced `assets/Pinjala_Hemachandra_Resume_Online.pdf` with the approved 2-page A4 Online Resume (`Pinjala Hemachandra - Resume (Single Page)`) containing 14 clickable links, clean FraudShield and MEDGUARD titles, `Java` and `Python` in Career Objective, `C` in Technical Skills, and `CS Core: DSA, SQL, OOP, DBMS, OS`.

---

## 📋 6. Pending Content & Future Update Instructions

- **FixNora Live Deployment:** `https://fixnora-web.vercel.app/` currently returns HTTP 404; replace `assets/projects/fixnora-cover.svg` with a live application screenshot once FixNora is deployed.
- **Adding / Modifying Projects in the Future:**
  - Open `assets/js/projects-data.js` and edit the project's metadata object. The HTML dynamically reads from this file, ensuring you never have to copy-paste repetitive card markup.

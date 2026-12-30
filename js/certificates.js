/* ==========================================================================
   INTERNSHIPS, ACHIEVEMENTS & CERTIFICATIONS DATA
   100% verified from attached Resume PDFs + inspected Google Drive folders
   (Certificates, NPTEL, Cohorts, and Drive root credentials).
   Zero fabricated dates, grades, DOIs, or duplicate entries.
   ========================================================================== */

const INTERNSHIPS_DATA = [
  {
    id: "smartbridge-aiml",
    role: "AI & ML Intern",
    org: "SmartBridge Educational Services",
    duration: "May 2025 – July 2025",
    icon: "fa-solid fa-brain",
    accent: "green",
    description:
      "Prepared datasets for model training in Python through data preprocessing and feature scaling, applied supervised machine learning techniques, and evaluated model performance using accuracy, precision, recall, and confusion matrix analysis.",
    tech: ["Python", "Machine Learning", "Feature Scaling", "Model Evaluation"],
    file: null,
    verifyNote: "Verified on latest resume (no separate certificate file in Drive)"
  },
  {
    id: "aws-data-eng",
    role: "Data Engineering Virtual Internship",
    org: "AICTE – EduSkills · AWS Academy & SmartBridge",
    duration: "April 2025 – June 2025",
    icon: "fa-brands fa-aws",
    accent: "pink",
    description:
      "Completed 10-week virtual internship (Grade B, ID: 02b79c35e3813cb77bd4f41e9b8c9331) processing 50,000+ records with Python and SQL, designing ETL data transformation workflows, and studying AWS cloud data storage and processing.",
    tech: ["AWS Academy", "Python", "SQL", "ETL Pipelines"],
    file: "assets/internships/aws-data-engineering.png"
  },
  {
    id: "google-cloud-genai",
    role: "Google Cloud Generative AI Virtual Internship",
    org: "SmartBridge & SmartInternz",
    duration: "18 September 2024 – 29 October 2024",
    icon: "fa-brands fa-google",
    accent: "green",
    description:
      "Completed virtual internship on Google Cloud Generative AI (Certificate ID: VIP-AI-2024-9414, issued Nov 7, 2024), gaining hands-on experience with Generative AI workflows, prompt engineering, and Google Cloud AI tooling.",
    tech: ["Google Cloud", "Generative AI", "AI/ML Workflows"],
    file: "assets/internships/google-cloud-genai.png"
  },
  {
    id: "google-aiml",
    role: "AI-ML Virtual Internship",
    org: "AICTE – EduSkills · Google for Developers",
    duration: "October – December 2024",
    icon: "fa-solid fa-robot",
    accent: "pink",
    description:
      "Completed 10-week AI-ML Virtual Internship supported by Google for Developers India Edu Program (Grade B, ID: bb2dc16b06727e9c7037a6df2d1cb111), focusing on preprocessing and Scikit-learn ML models achieving 80%+ accuracy.",
    tech: ["Python", "Scikit-learn", "Machine Learning"],
    file: "assets/internships/google-aiml.pdf"
  },
  {
    id: "csc-dsa-java",
    role: "DSA Using Java Internship Program",
    org: "APSCHE & Council for Skills and Competencies (CSC India)",
    duration: "04 May 2025 – 15 July 2025",
    icon: "fa-brands fa-java",
    accent: "green",
    description:
      "Completed APSCHE Student Internship Initiative program on Data Structures and Algorithms using Java (Certificate ID: CSCIndia-zbu8dl05), strengthening algorithmic problem-solving and Java implementation skills.",
    tech: ["Java", "Data Structures", "Algorithms"],
    file: "assets/internships/csc-dsa-java-internship.png"
  },
  {
    id: "anurag-it-web",
    role: "Web Development Intern",
    org: "Anurag IT Solutions Pvt.",
    duration: "15 July 2024 – 15 August 2024",
    icon: "fa-solid fa-laptop-code",
    accent: "pink",
    description:
      "Completed 30-day frontend development internship building responsive web pages and interactive UI components with HTML5, CSS3, Bootstrap, JavaScript, and jQuery.",
    tech: ["HTML5", "CSS3", "Bootstrap", "JavaScript", "jQuery"],
    file: "assets/internships/anurag-it-web-dev.pdf"
  },
  {
    id: "palo-alto-cyber",
    role: "Cybersecurity Virtual Internship",
    org: "AICTE – EduSkills · Palo Alto Networks",
    duration: "July – September 2024",
    icon: "fa-solid fa-shield-halved",
    accent: "green",
    description:
      "Completed 10-week Cybersecurity Virtual Internship supported by Palo Alto Networks (Grade A, ID: 77243adc6b331ba1c740a06823beff09), covering network security principles and cloud defense fundamentals.",
    tech: ["Cybersecurity", "Network Security", "Palo Alto Networks"],
    file: "assets/internships/palo-alto-cybersecurity.pdf"
  },
  {
    id: "google-android-dev",
    role: "Android Developer Virtual Internship",
    org: "AICTE – EduSkills · Google for Developers",
    duration: "January – March 2025",
    icon: "fa-brands fa-android",
    accent: "pink",
    description:
      "Completed 10-week Android Developer Virtual Internship supported by Google for Developers India Edu Program (Grade E, ID: 5aa939e3c21fce3488fb4cfac6ec0b89).",
    tech: ["Android", "Mobile Development", "Google Developers"],
    file: "assets/internships/google-android-dev.pdf"
  },
  {
    id: "eduskills-py-fullstack",
    role: "Python Fullstack Developer Virtual Internship",
    org: "AICTE – EduSkills Academy",
    duration: "July – September 2025",
    icon: "fa-brands fa-python",
    accent: "green",
    description:
      "Completed 10-week Python Fullstack Developer Virtual Internship supported by EduSkills Academy (Grade D, ID: 9600ca7d58668d66f502daed9bda7c7f).",
    tech: ["Python", "Full Stack", "Web Development"],
    file: "assets/internships/eduskills-python-fullstack.pdf"
  },
  {
    id: "wadhwani-employability",
    role: "Employability Skill Job Ready Virtual Internship",
    org: "AICTE – EduSkills · Wadhwani Foundation",
    duration: "October – December 2025",
    icon: "fa-solid fa-briefcase",
    accent: "pink",
    description:
      "Completed 10-week Employability Skill Job Ready Virtual Internship supported by Wadhwani Foundation with Grade O (Outstanding) (ID: 01649a35380be09a5213c03f4309edfe).",
    tech: ["Workplace Readiness", "Communication", "Professional Skills"],
    file: "assets/internships/wadhwani-employability-internship.pdf"
  },
  {
    id: "fortinet-netsec",
    role: "Network Security Associate Virtual Internship",
    org: "AICTE – EduSkills · Fortinet",
    duration: "April – June 2024",
    icon: "fa-solid fa-network-wired",
    accent: "green",
    description:
      "Completed 10-week Network Security Associate Virtual Internship supported by Fortinet (Grade D, ID: b69505bd1aa35aba8e0fb5393c584e94).",
    tech: ["Network Security", "Fortinet"],
    file: "assets/internships/fortinet-network-security.pdf"
  },
  {
    id: "blueprism-rpa",
    role: "Intelligent Automation Virtual Internship",
    org: "AICTE – EduSkills · SS&C Blue Prism",
    duration: "January – March 2024",
    icon: "fa-solid fa-gears",
    accent: "pink",
    description:
      "Completed 10-week Intelligent Automation Virtual Internship supported by SS&C Blue Prism (Grade P, ID: f65bd781564771ace290f0137755ca85).",
    tech: ["Intelligent Automation", "SS&C Blue Prism"],
    file: "assets/internships/blueprism-intelligent-automation.pdf"
  }
];

const ACHIEVEMENTS_DATA = [
  {
    id: "gate-qualified",
    title: "GATE Qualified (3rd Year of B.Tech)",
    org: "Graduate Aptitude Test in Engineering · CS (2026)",
    type: "National Exam",
    major: true,
    icon: "fa-solid fa-star",
    description:
      "Qualified GATE in Computer Science and Information Technology (CS) during the 3rd year of B.Tech (CSE Honors), demonstrating strong mastery of core CS fundamentals.",
    file: null,
    verifyNote: "Verified on resume and Drive scorecard (private scorecard withheld for privacy)"
  },
  {
    id: "flipkart-grid",
    title: "Flipkart GRID 8.0 – Runner Up",
    org: "Flipkart GRID",
    type: "National Competition",
    major: true,
    icon: "fa-solid fa-trophy",
    description:
      "Recognized as Runner Up in Flipkart GRID 8.0, demonstrating strong engineering problem-solving, collaboration, and execution in a competitive national technology challenge.",
    file: null,
    verifyNote: "Verified on latest resume (certificate file not stored in Drive)"
  },
  {
    id: "innovexa-2k26",
    title: "Innovexa-2K26 – 1st Prize Project Expo Winner",
    org: "Pragati Engineering College · STRIDES 2K26 (09 Jan 2026)",
    type: "1st Prize · Project Expo",
    major: true,
    icon: "fa-solid fa-award",
    description:
      "Secured 1st Prize in Innovexa at EPROZYNE-2K26 under STRIDES (held 09/01/2026) for the embedded IoT project 'Vehicle and Fuel Theft Detection System'.",
    file: "assets/achievements/innovexa-2k26.jpg"
  },
  {
    id: "nocode-ml-book",
    title: "Published Book: No-Code ML – Democratizing AI for Everyone",
    org: "Pragati Engineering College Achievement Certificate (2025)",
    type: "Published Book",
    major: true,
    icon: "fa-solid fa-book-open",
    description:
      "Awarded Student Achievement Certificate for publishing a book on 'No-Code Machine Learning: Democratizing AI For Everyone' during 2025.",
    file: "assets/achievements/nocode-ml-book.jpg"
  },
  {
    id: "smpc-zkp-paper",
    title: "Published Paper: Pedersen Commitments with ZKPs in SMPC",
    org: "MAT Journals · Vol. 2, Issue 3 (2025) · eISSN: 3048-9156",
    type: "Journal Publication",
    major: true,
    icon: "fa-solid fa-scroll",
    description:
      "Published 'A Comprehensive Study for Integrating Pedersen Commitments with Zero-Knowledge Proofs in SMPC' in Journal of Hacking Techniques, Digital Crime Prevention and Computer Virology.",
    file: "assets/achievements/smpc-zkp-research-paper.pdf"
  },
  {
    id: "tech-slides",
    title: "Tech Slides – 1st Prize PPT Presentation (2025)",
    org: "Pragati Engineering College · Eprozyne-2k25 (10 Jan 2025)",
    type: "1st Prize · Presentation",
    major: false,
    icon: "fa-solid fa-person-chalkboard",
    description:
      "Secured 1st Prize in the Tech Slides technical presentation event at Eprozyne-2k25 under STRIDES (held 10th Jan 2025).",
    file: "assets/achievements/tech-slides-2025.jpg"
  },
  {
    id: "educational-hunt",
    title: "Educational Hunt Quiz – Winner",
    org: "Rotaract Club of Pragati Engineering College (24 Jan 2025)",
    type: "Event Winner",
    major: false,
    icon: "fa-solid fa-medal",
    description:
      "Awarded Winner Certificate of Appreciation in the 'Educational Hunt' Quiz Competition organized by Rotaract Club of Pragati Engineering College.",
    file: "assets/achievements/educational-hunt.pdf"
  },
  {
    id: "aignite-hackathon",
    title: "AIgnite – National Gen AI Training & Hackathon",
    org: "SIET & V Cube Software Solutions (29 Dec 2025)",
    type: "Hackathon",
    major: false,
    icon: "fa-solid fa-robot",
    description:
      "Participated in AIGNITE – National Level Hands-on Gen AI Training & Hackathon, building and deploying Campus Bot with Streamlit and Gemini API.",
    file: "assets/achievements/aignite-hackathon.jpg"
  },
  {
    id: "flipkart-runway",
    title: "Flipkart Runway: Season 5 – Online Assessment",
    org: "Flipkart & Unstop",
    type: "Competition",
    major: false,
    icon: "fa-solid fa-bag-shopping",
    description:
      "Participated in the Online Assessment of Flipkart Runway: Season 5 organized by Flipkart.",
    file: "assets/achievements/flipkart-runway-season5.jpg"
  }
];

/* Tiered Certifications — Industry Credentials vs NPTEL vs Courses & Workshops */
const CERTIFICATIONS_DATA = [
  // ---- PROFESSIONAL CERTIFICATIONS (9) ----
  {
    id: "aws-saa",
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services (AWS)",
    date: "Aug 9, 2026",
    tier: "Professional",
    category: "AWS",
    icon: "fa-brands fa-aws",
    file: "assets/certificates/aws-solutions-architect-associate.pdf"
  },
  {
    id: "aws-dva",
    title: "AWS Certified Developer – Associate",
    issuer: "Amazon Web Services (AWS)",
    date: "Aug 9, 2026",
    tier: "Professional",
    category: "AWS",
    icon: "fa-brands fa-aws",
    file: "assets/certificates/aws-developer-associate.pdf"
  },
  {
    id: "ms-fabric-de",
    title: "Microsoft Certified: Fabric Data Engineer Associate",
    issuer: "Microsoft",
    date: "Jul 24, 2026",
    tier: "Professional",
    category: "Microsoft",
    icon: "fa-brands fa-microsoft",
    file: "assets/certificates/microsoft-fabric-data-engineer-associate.pdf"
  },
  {
    id: "aws-ai-practitioner",
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Jul 29, 2026",
    tier: "Professional",
    category: "AWS",
    icon: "fa-brands fa-aws",
    file: "assets/certificates/aws-ai-practitioner.pdf"
  },
  {
    id: "aws-cloud-practitioner",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Jul 29, 2026",
    tier: "Professional",
    category: "AWS",
    icon: "fa-brands fa-aws",
    file: "assets/certificates/aws-cloud-practitioner.pdf"
  },
  {
    id: "servicenow-csa",
    title: "ServiceNow Certified System Administrator (CSA)",
    issuer: "ServiceNow",
    date: "Jun 11, 2026",
    tier: "Professional",
    category: "ServiceNow",
    icon: "fa-solid fa-certificate",
    file: "assets/certificates/servicenow-csa.pdf"
  },
  {
    id: "servicenow-cad",
    title: "ServiceNow Certified Application Developer (CAD)",
    issuer: "ServiceNow",
    date: "Jun 16, 2026",
    tier: "Professional",
    category: "ServiceNow",
    icon: "fa-solid fa-certificate",
    file: "assets/certificates/servicenow-cad.pdf"
  },
  {
    id: "salesforce-agentforce",
    title: "Salesforce Certified Agentforce Specialist",
    issuer: "Salesforce",
    date: "Jun 29, 2025",
    tier: "Professional",
    category: "Salesforce",
    icon: "fa-brands fa-salesforce",
    file: "assets/certificates/salesforce-agentforce.pdf"
  },
  {
    id: "alibaba-cloud-dev",
    title: "Alibaba Cloud Certified Developer",
    issuer: "Alibaba Cloud",
    date: "Valid until Mar 19, 2026",
    tier: "Professional",
    category: "Other Certifications",
    icon: "fa-solid fa-cloud",
    file: "assets/certificates/alibaba-cloud-certified-developer.jpg"
  },

  // ---- NPTEL COURSE CERTIFICATES (6) ----
  {
    id: "nptel-bi",
    title: "Business Intelligence & Analytics (12-Week)",
    issuer: "NPTEL",
    date: "Jan–Apr 2026",
    grade: "86% · Silver",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-solid fa-chart-column",
    file: "assets/certificates/nptel-bi-analytics.pdf"
  },
  {
    id: "nptel-py-ds",
    title: "Python for Data Science",
    issuer: "NPTEL",
    date: "Jan–Feb 2025",
    grade: "87% · Top 2% · Silver",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-brands fa-python",
    file: null,
    verifyNote: "Verified on resume (separate NPTEL PDF not present in Drive folder)"
  },
  {
    id: "nptel-joy-python",
    title: "The Joy of Computing Using Python (12-Week)",
    issuer: "NPTEL",
    date: "Jul–Oct 2024",
    grade: "92% · Top 5% · Gold",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-brands fa-python",
    file: "assets/certificates/nptel-joy-of-computing.pdf"
  },
  {
    id: "nptel-privacy",
    title: "Privacy and Security in Online Social Media (12-Week)",
    issuer: "NPTEL",
    date: "Jul–Oct 2025",
    grade: "81%",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-solid fa-lock",
    file: "assets/certificates/nptel-privacy-security.pdf"
  },
  {
    id: "nptel-c",
    title: "Problem Solving through Programming In C (12-Week)",
    issuer: "NPTEL",
    date: "Jan–Apr 2024",
    grade: "57%",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-solid fa-code",
    file: "assets/certificates/nptel-problem-solving-c.pdf"
  },
  {
    id: "nptel-quantum",
    title: "Introduction to Quantum Computing & Qiskit (4-Week)",
    issuer: "NPTEL",
    date: "Jan–Feb 2026",
    grade: "53%",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-solid fa-atom",
    file: "assets/certificates/nptel-quantum-qiskit.pdf"
  },

  // ---- OTHER COURSE COMPLETION, SKILL & WORKSHOP CERTIFICATES (19) ----
  {
    id: "infosys-prompt",
    title: "Prompt Engineering",
    issuer: "Infosys Springboard",
    date: "May 3, 2025",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-wand-magic-sparkles",
    file: "assets/certificates/infosys-prompt-engineering.jpg"
  },
  {
    id: "infosys-dsa-java",
    title: "Data Structures and Algorithms using Java",
    issuer: "Infosys Springboard",
    date: "Jun 24, 2025",
    tier: "Course Completion",
    category: "Programming",
    icon: "fa-brands fa-java",
    file: "assets/certificates/infosys-dsa-java.pdf"
  },
  {
    id: "nasscom-rdbms",
    title: "RDBMS for Data Science",
    issuer: "FutureSkills Prime / NASSCOM",
    date: "Oct 7, 2026",
    tier: "Assessment Cert",
    category: "Other Certifications",
    icon: "fa-solid fa-database",
    file: "assets/certificates/nasscom-rdbms-data-science.pdf"
  },
  {
    id: "llm-young-devs",
    title: "LLM For Young Developers – Foundational Course",
    issuer: "FutureSkills Prime",
    date: "Oct 27, 2026",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-brain",
    file: "assets/certificates/llm-young-developers.pdf"
  },
  {
    id: "ey-ms-ai-passport",
    title: "AI Skills Passport",
    issuer: "EY & Microsoft",
    date: "Dec 2025",
    tier: "Course Completion",
    category: "Microsoft",
    icon: "fa-brands fa-microsoft",
    file: "assets/certificates/ey-microsoft-ai-skills-passport.pdf"
  },
  {
    id: "ibm-design-thinking",
    title: "Enterprise Design Thinking Practitioner",
    issuer: "IBM SkillsBuild",
    date: "Dec 11, 2025",
    tier: "Skill Certificate",
    category: "Other Certifications",
    icon: "fa-solid fa-lightbulb",
    file: "assets/certificates/ibm-enterprise-design-thinking.png"
  },
  {
    id: "python-hackerrank",
    title: "Python (Basic) Skill Certification",
    issuer: "HackerRank",
    date: "Feb 11, 2025",
    tier: "Skill Certificate",
    category: "Programming",
    icon: "fa-solid fa-terminal",
    file: "assets/certificates/python-hackerrank.png"
  },
  {
    id: "servicenow-micro",
    title: "Micro-Certification – Welcome to ServiceNow",
    issuer: "ServiceNow",
    date: "Jul 2, 2025",
    tier: "Micro-Certification",
    category: "ServiceNow",
    icon: "fa-solid fa-certificate",
    file: "assets/certificates/servicenow-micro.jpg"
  },
  {
    id: "cloud-aajhub",
    title: "Cloud Computing Course",
    issuer: "Aajhub & Sapienz Recruit",
    date: "Jun 17, 2025",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-cloud",
    file: "assets/certificates/cloud-computing-aajhub.jpg"
  },
  {
    id: "cisco-networking",
    title: "Networking Essentials",
    issuer: "Cisco Networking Academy",
    date: "Jul 9, 2024",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-network-wired",
    file: "assets/certificates/cisco-networking-essentials.png"
  },
  {
    id: "stanford-cs101",
    title: "CSX0001: Computer Science 101",
    issuer: "StanfordOnline / edX Verified",
    date: "Apr 11, 2024",
    tier: "Verified Certificate",
    category: "Programming",
    icon: "fa-solid fa-graduation-cap",
    file: "assets/certificates/stanford-cs101-edx.jpg"
  },
  {
    id: "brainovision-java-fs",
    title: "Java Full Stack with React JS & AI (NSSTP-2K24)",
    issuer: "Brainovision Solutions & PEC",
    date: "Dec 2–22, 2024",
    tier: "Training Program",
    category: "Web Development",
    icon: "fa-solid fa-layer-group",
    file: "assets/certificates/brainovision-java-fullstack-ai.png"
  },
  {
    id: "datavalley-ds-nlp",
    title: "Hands-on Data Science & NLP Workshop",
    issuer: "Datavalley India & PEC",
    date: "Mar 5–6, 2025",
    tier: "Workshop",
    category: "Other Certifications",
    icon: "fa-solid fa-robot",
    file: "assets/certificates/datavalley-ds-nlp.jpg"
  },
  {
    id: "brainovision-ds-py",
    title: "Data Science using Python Workshop",
    issuer: "Brainovision Solutions & PEC",
    date: "Feb 19–23, 2024",
    tier: "Workshop",
    category: "Programming",
    icon: "fa-brands fa-python",
    file: "assets/certificates/brainovision-ds-python-workshop.jpg"
  },
  {
    id: "huebits-iot-esp32",
    title: "IoT Solution Design: ESP32 & Cloud Ecosystems",
    issuer: "Huebits Tech & PEC",
    date: "Oct 13–17, 2025",
    tier: "Workshop",
    category: "Other Certifications",
    icon: "fa-solid fa-microchip",
    file: "assets/certificates/huebits-iot-esp32-workshop.jpg"
  },
  {
    id: "wadhwani-employability-cert",
    title: "JobReady: Employability Skills (79 Hours)",
    issuer: "Wadhwani Foundation / EduSkills",
    date: "Dec 26, 2025",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-briefcase",
    file: "assets/certificates/wadhwani-employability-basic.pdf"
  },
  {
    id: "wadhwani-ignite",
    title: "Ignite for Entrepreneurs – India (42 Hours)",
    issuer: "Wadhwani Global Entrepreneur",
    date: "Oct 24, 2025",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-seedling",
    file: "assets/certificates/wadhwani-ignite-entrepreneurs.pdf"
  },
  {
    id: "letsupgrade-dataviz",
    title: "Data Visualization with Python Workshop",
    issuer: "LetsUpgrade & GDG MAD",
    date: "Feb 25, 2024",
    tier: "Workshop",
    category: "Programming",
    icon: "fa-solid fa-chart-pie",
    file: "assets/certificates/letsupgrade-data-viz.png"
  },
  {
    id: "letsupgrade-spam",
    title: "Python Project: Build Email Spam Detector",
    issuer: "LetsUpgrade & GDG MAD",
    date: "Mar 11–13, 2024",
    tier: "Workshop",
    category: "Programming",
    icon: "fa-solid fa-envelope-circle-check",
    file: "assets/certificates/letsupgrade-spam-detector.png"
  },
  {
    id: "tech-fusion-2025",
    title: "TECH-FUSION (EPROZYNE-2K25)",
    issuer: "Pragati Engineering College CSE",
    date: "2025",
    tier: "Symposium",
    category: "Other Certifications",
    icon: "fa-solid fa-bolt",
    file: "assets/certificates/tech-fusion-2025.pdf"
  }
];

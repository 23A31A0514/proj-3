/* ==========================================================================
   INTERNSHIPS, ACHIEVEMENTS & CERTIFICATIONS DATA
   Strictly based on prompt-provided records + GitHub inspection.
   Zero fabricated dates, grades, DOIs, or certificates.
   `file`: drop the real PDF/PNG/JPG from Google Drive at the exact path below
         to automatically display thumbnails and full-size lightbox previews.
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
      "Completed a structured AI & Machine Learning internship focused on practical data preprocessing, feature scaling, supervised model training, and rigorous evaluation using accuracy, precision, recall, and confusion matrices.",
    highlights: [
      "Data preprocessing and feature scaling workflows",
      "Machine learning model training in Python",
      "Evaluation via accuracy, precision, recall & confusion matrix"
    ],
    tech: ["Python", "Machine Learning", "Data Preprocessing", "Model Evaluation"],
    file: "assets/internships/smartbridge-aiml.pdf",
    verifyStatus: "Pending Drive certificate verification"
  },
  {
    id: "aws-data-eng",
    role: "AWS Data Engineering Virtual Internship",
    org: "SmartBridge (AWS Data Engineering)",
    duration: "April 2025 – June 2025",
    icon: "fa-brands fa-aws",
    accent: "pink",
    description:
      "Completed a virtual data engineering internship with SmartBridge focused on processing datasets with Python and SQL (50,000+ records), exploring ETL pipeline design and data transformation workflows, and studying AWS cloud data storage and processing.",
    highlights: [
      "Processed 50,000+ records using Python & SQL",
      "Explored ETL pipeline design and data transformation workflows",
      "Studied AWS cloud data storage and processing concepts"
    ],
    tech: ["AWS", "Python", "SQL", "ETL Pipelines"],
    file: "assets/internships/aws-data-engineering.pdf",
    verifyStatus: "Verified on resume; certificate pending Drive sync"
  },
  {
    id: "google-cloud-genai",
    role: "Google Cloud Generative AI Virtual Internship",
    org: "Google for Developers",
    duration: "September 2024 – December 2024",
    icon: "fa-brands fa-google",
    accent: "green",
    description:
      "Completed a 10-week virtual internship focused on Generative AI and Google Cloud fundamentals, gaining practical exposure to modern AI/ML workflows, prompt engineering, and cloud-based developer tooling.",
    highlights: [
      "10-week structured Generative AI program",
      "Google Cloud AI/ML workflow fundamentals",
      "Hands-on cloud tooling and prompt design"
    ],
    tech: ["Google Cloud", "Generative AI", "AI/ML Workflows"],
    file: "assets/internships/google-cloud-genai.pdf",
    verifyStatus: "Pending Drive certificate verification"
  },
  {
    id: "google-aiml",
    role: "Google AI-ML Virtual Internship",
    org: "Google for Developers / Virtual Program",
    duration: "October 2024 – December 2024",
    icon: "fa-solid fa-robot",
    accent: "pink",
    description:
      "Worked through end-to-end supervised ML tasks including data cleaning, preprocessing, feature preparation, and Scikit-learn model development, achieving 80%+ classification accuracy on internship tasks.",
    highlights: [
      "Data preprocessing and pipeline preparation",
      "ML models built with Python & Scikit-learn",
      "Achieved 80%+ model accuracy"
    ],
    tech: ["Python", "Scikit-learn", "Machine Learning"],
    file: "assets/internships/google-aiml.pdf",
    verifyStatus: "Pending Drive certificate verification"
  },
  {
    id: "palo-alto-cyber",
    role: "Palo Alto Cybersecurity Virtual Internship",
    org: "Palo Alto Networks / Virtual Program",
    duration: "July 2024 – September 2024",
    icon: "fa-solid fa-shield-halved",
    accent: "green",
    description:
      "Completed foundational training in cybersecurity principles, threat awareness, network security concepts, and defensive best practices relevant to modern software and cloud environments.",
    highlights: [
      "Cybersecurity fundamentals & threat concepts",
      "Network and application security awareness",
      "Foundational cloud defense principles"
    ],
    tech: ["Cybersecurity", "Network Security", "Security Fundamentals"],
    file: "assets/internships/palo-alto-cybersecurity.pdf",
    verifyStatus: "Pending Drive certificate verification"
  }
];

const ACHIEVEMENTS_DATA = [
  {
    id: "gate-qualified",
    title: "GATE Qualified (3rd Year of B.Tech)",
    org: "Graduate Aptitude Test in Engineering",
    type: "National Exam",
    major: true,
    icon: "fa-solid fa-star",
    description:
      "Qualified GATE during the 3rd year of B.Tech Computer Science and Engineering (Honors), demonstrating strong mastery of core computer science fundamentals and problem-solving.",
    file: "assets/achievements/gate-scorecard.pdf",
    verifyStatus: "Verified on latest resume"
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
    file: "assets/achievements/flipkart-grid-8.pdf",
    verifyStatus: "Verified on latest resume; certificate pending Drive sync"
  },
  {
    id: "innovexa-2k26",
    title: "Innovexa-2K26 – Project Expo Winners",
    org: "Innovexa-2K26 Project Expo",
    type: "1st Place · Project Expo",
    major: true,
    icon: "fa-solid fa-award",
    description:
      "Won the Innovexa-2K26 Project Expo for the embedded IoT project 'Vehicle and Fuel Theft Detection System', built with ESP32, HW-611 pressure sensing, vibration detection, and latched buzzer alarm.",
    file: "assets/achievements/innovexa-2k26.pdf",
    verifyStatus: "Verified on latest resume; certificate pending Drive sync"
  },
  {
    id: "nocode-ml-publication",
    title: "No-Code ML: Democratizing AI for Everyone",
    org: "Published Book",
    type: "Published Book",
    major: true,
    icon: "fa-solid fa-book-open",
    description:
      "Authored published book 'No-Code ML: Democratizing AI for Everyone', exploring accessible machine learning concepts and workflows.",
    file: "assets/achievements/nocode-ml-publication.pdf",
    verifyStatus: "Verified as Published Book on latest resume"
  },
  {
    id: "tech-slides",
    title: "Tech Slides – PPT Presentation Winners (2025)",
    org: "Technical Event · 2025",
    type: "Presentation Winner",
    major: false,
    icon: "fa-solid fa-person-chalkboard",
    description:
      "Won the Tech Slides technical presentation event (2025), showcasing clear technical communication, structured storytelling, and confident stage delivery.",
    file: "assets/achievements/tech-slides.pdf",
    verifyStatus: "Verified on latest resume; certificate pending Drive sync"
  },
  {
    id: "educational-hunt",
    title: "Educational Hunt – Winners",
    org: "Rotaract Club",
    type: "Event Winner",
    major: false,
    icon: "fa-solid fa-medal",
    description:
      "Secured the winning position in the Educational Hunt competition organized by the Rotaract Club, highlighting analytical thinking, teamwork, and quick decision-making.",
    file: "assets/achievements/educational-hunt.pdf",
    verifyStatus: "Certificate verification pending Drive sync"
  },
  {
    id: "adaptive-fuzzy-bookchp",
    title: "Adaptive Fuzzy Control Mechanisms in Smart Grids",
    org: "Verified GitHub Research Repository",
    type: "Research Repo",
    major: false,
    icon: "fa-solid fa-file-lines",
    description:
      "Maintains backing dataset and manuscript draft for 'Adaptive Fuzzy Control Mechanisms for Enhancing Stability and Efficiency in Smart Grids and Virtual Power Plants' on GitHub.",
    link: "https://github.com/23A31A0514/bookchp-Adaptive-Fuzzy-Control-Mechanisms-for-Enhancing-Stability-and-Efficiency-excel",
    linkLabel: "View GitHub Repo",
    file: null,
    verifyStatus: "Verified on GitHub (23A31A0514)"
  }
];

/* Tiered Certifications — keeps Professional Credentials distinct from Course Certificates */
const CERTIFICATIONS_DATA = [
  // ---- PROFESSIONAL CERTIFICATIONS (5) ----
  {
    id: "servicenow-csa",
    title: "ServiceNow Certified System Administrator (CSA)",
    issuer: "ServiceNow",
    date: "Jun 2026",
    tier: "Professional",
    category: "ServiceNow",
    icon: "fa-solid fa-certificate",
    file: "assets/certificates/servicenow-csa.pdf"
  },
  {
    id: "servicenow-cad",
    title: "ServiceNow Certified Application Developer (CAD)",
    issuer: "ServiceNow",
    date: "Jun 2026",
    tier: "Professional",
    category: "ServiceNow",
    icon: "fa-solid fa-certificate",
    file: "assets/certificates/servicenow-cad.pdf"
  },
  {
    id: "aws-ai-practitioner",
    title: "AWS Certified AI Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Jul 2026",
    tier: "Professional",
    category: "AWS",
    icon: "fa-brands fa-aws",
    file: "assets/certificates/aws-ai-practitioner.pdf"
  },
  {
    id: "aws-cloud-practitioner",
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    date: "Jul 2026",
    tier: "Professional",
    category: "AWS",
    icon: "fa-brands fa-aws",
    file: "assets/certificates/aws-cloud-practitioner.pdf"
  },
  {
    id: "salesforce-agentforce",
    title: "Salesforce Certified Agentforce Specialist",
    issuer: "Salesforce",
    date: "Jun 2025",
    tier: "Professional",
    category: "Salesforce",
    icon: "fa-brands fa-salesforce",
    file: "assets/certificates/salesforce-agentforce.pdf"
  },

  // ---- NPTEL COURSE CERTIFICATES (7) ----
  {
    id: "nptel-bi",
    title: "Business Intelligence and Analytics",
    issuer: "NPTEL",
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
    grade: "87% · Top 2% · Silver",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-brands fa-python",
    file: "assets/certificates/nptel-python-data-science.pdf"
  },
  {
    id: "nptel-joy-python",
    title: "The Joy of Computing Using Python",
    issuer: "NPTEL",
    grade: "92% · Top 5% · Gold",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-brands fa-python",
    file: "assets/certificates/nptel-joy-of-computing.pdf"
  },
  {
    id: "nptel-c",
    title: "Problem Solving Through C",
    issuer: "NPTEL",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-solid fa-code",
    file: "assets/certificates/nptel-problem-solving-c.pdf"
  },
  {
    id: "nptel-privacy",
    title: "Privacy and Security in Online Social Media",
    issuer: "NPTEL",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-solid fa-lock",
    file: "assets/certificates/nptel-privacy-security.pdf"
  },
  {
    id: "nptel-responsible-ai",
    title: "Responsible and Safe AI Systems",
    issuer: "NPTEL",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-solid fa-shield-heart",
    file: "assets/certificates/nptel-responsible-ai.pdf"
  },
  {
    id: "nptel-quantum",
    title: "Introduction to Quantum Computing and Qiskit",
    issuer: "NPTEL",
    tier: "NPTEL Course",
    category: "NPTEL",
    icon: "fa-solid fa-atom",
    file: "assets/certificates/nptel-quantum-qiskit.pdf"
  },

  // ---- OTHER COURSE & LEARNING CERTIFICATES ----
  {
    id: "infosys-prompt",
    title: "Prompt Engineering",
    issuer: "Infosys Springboard",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-wand-magic-sparkles",
    file: "assets/certificates/infosys-prompt-engineering.pdf"
  },
  {
    id: "google-foundations-data",
    title: "Foundations: Data",
    issuer: "Google",
    tier: "Course Completion",
    category: "Google",
    icon: "fa-brands fa-google",
    file: "assets/certificates/google-foundations-data.pdf"
  },
  {
    id: "hands-on-ds-nlp",
    title: "Hands-on Data Science and NLP",
    issuer: "Course Completion",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-brain",
    file: "assets/certificates/hands-on-ds-nlp.pdf"
  },
  {
    id: "frontend-anurag",
    title: "Frontend Developer",
    issuer: "Anurag IT Solutions",
    tier: "Course Completion",
    category: "Web Development",
    icon: "fa-solid fa-laptop-code",
    file: "assets/certificates/frontend-anurag-it.pdf"
  },
  {
    id: "dsa-java",
    title: "DSA Using Java",
    issuer: "Course Completion",
    tier: "Course Completion",
    category: "Programming",
    icon: "fa-brands fa-java",
    file: "assets/certificates/dsa-using-java.pdf"
  },
  {
    id: "dsa-python",
    title: "DSA Using Python",
    issuer: "Course Completion",
    tier: "Course Completion",
    category: "Programming",
    icon: "fa-brands fa-python",
    file: "assets/certificates/dsa-using-python.pdf"
  },
  {
    id: "python-hackerrank",
    title: "Python",
    issuer: "HackerRank",
    tier: "Skill Certificate",
    category: "Programming",
    icon: "fa-solid fa-terminal",
    file: "assets/certificates/python-hackerrank.pdf"
  },
  {
    id: "rdbms-ds",
    title: "RDBMS for Data Science",
    issuer: "Course Completion",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-database",
    file: "assets/certificates/rdbms-for-data-science.pdf"
  },
  {
    id: "cloud-aajhub",
    title: "Cloud Computing",
    issuer: "Aajhub",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-cloud",
    file: "assets/certificates/cloud-computing-aajhub.pdf"
  },
  {
    id: "job-ready-skills",
    title: "Job Ready Employability Skills",
    issuer: "Course Completion",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-briefcase",
    file: "assets/certificates/job-ready-employability.pdf"
  },
  {
    id: "web-fullstack-cert",
    title: "Web Full Stack Developer",
    issuer: "Course Completion",
    tier: "Course Completion",
    category: "Web Development",
    icon: "fa-solid fa-layer-group",
    file: "assets/certificates/web-full-stack.pdf"
  },
  {
    id: "edx-101",
    title: "edX 101",
    issuer: "edX",
    tier: "Course Completion",
    category: "Other Certifications",
    icon: "fa-solid fa-graduation-cap",
    file: "assets/certificates/edx-101.pdf"
  }
];

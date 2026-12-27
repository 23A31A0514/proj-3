/* ==========================================================================
   PROJECT SHOWCASE DATA — 100% VERIFIED FROM GITHUB (github.com/23A31A0514)
   ========================================================================== */

const PROJECTS_DATA = [
  {
    id: "bugpilot-ai",
    title: "BugPilot AI – Multi-Agent Python Bug Fixing System",
    shortTitle: "BugPilot AI",
    category: "Full Stack",
    categories: ["Full Stack", "AI/ML"],
    badge: "Flagship · Multi-Agent",
    image: "assets/projects/bugpilot-ai.svg",
    imageAlt: "BugPilot AI four-agent LangGraph Python debugging workflow preview",
    repoUrl: "https://github.com/23A31A0514/project--2",
    demoUrl: null,
    summary:
      "A full-stack multi-agent web application that locates, analyzes, patches, and verifies Python bugs through four specialized AI agents orchestrated with LangGraph inside a hardened, isolated testing sandbox.",
    problem:
      "Manual debugging of syntax issues, runtime hazards, and subtle logic bugs is time-consuming, while unverified AI-generated patches can silently break working code or introduce unsafe execution risks.",
    solution:
      "Built a four-stage LangGraph pipeline (Bug Locator → Bug Analyst → Patch Generator → Testing Agent) paired with AST static analysis, pyflakes, Monaco side-by-side diffs, and an isolated pytest/unittest sandbox that verifies every patch before approval.",
    features: [
      "Four specialized agents: Bug Locator, Bug Analyst, Patch Generator, and Testing Agent orchestrated via LangGraph StateGraph.",
      "Defense-in-depth sandbox with AST safety scanning, scrubbed subprocess environment, execution timeouts, and output caps.",
      "Upload or paste Python code in Monaco Editor with side-by-side diff review, Approve / Reject workflow, and downloadable .patch files.",
      "Before-vs-after pytest/unittest verification report persisted in searchable SQLite history (MySQL-ready via SQLAlchemy).",
      "Deterministic local AST + pyflakes engine works out of the box with optional server-side LLM integration (Gemini / OpenAI / Anthropic)."
    ],
    techStack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "SQLAlchemy",
      "pytest",
      "pyflakes",
      "React",
      "Monaco Editor",
      "Vite"
    ],
    contribution:
      "Complete repository under 23A31A0514/project--2 including backend agents, sandbox runner, REST API routes, automated tests, and React SaaS frontend.",
    applications:
      "Developer productivity tools, automated code-review pipelines, CS education debugging assistants, and safe CI patch validation workflows."
  },
  {
    id: "queueless",
    title: "QueueLess – Smart Campus Queue & Appointment Management",
    shortTitle: "QueueLess",
    category: "Full Stack",
    categories: ["Full Stack", "Web Development"],
    badge: "Java Spring Boot",
    image: "assets/projects/queueless.svg",
    imageAlt: "QueueLess smart campus digital token and analytics dashboard preview",
    repoUrl: "https://github.com/23A31A0514/hcltech-mini-proj",
    demoUrl: null,
    summary:
      "A Java full-stack web platform that digitizes college office queues—such as Examination Cell, Administrative Office, Library, and Labs—with unique daily tokens, live queue tracking, and role-based dashboards.",
    problem:
      "Students spend valuable academic hours standing in physical queues at campus offices with no visibility into how many people are ahead or when a service counter will be free.",
    solution:
      "Engineered a Spring Boot 3 REST backend with @Transactional token locking, Spring Security RBAC, MySQL 8 persistence, and Bootstrap 5 + Chart.js portals allowing online booking, live 10-second polling, and admin counter analytics.",
    features: [
      "Sequential daily digital token generation with @Transactional locking and dynamic wait-time estimation.",
      "Separate role-based Student and Admin portals secured with Spring Security and BCrypt password hashing.",
      "Live queue progress auto-refreshing every 10 seconds with SERVING and COMPLETED status workflows.",
      "Database-backed service analytics dashboard built with Chart.js, Spring Data JPA, and MySQL 8.",
      "Container-ready with Dockerfile, Render blueprint config, JUnit 5 / Mockito test setup, and complete API & DB documentation."
    ],
    techStack: [
      "Java 17",
      "Spring Boot 3.3.5",
      "Spring Security",
      "Spring Data JPA",
      "MySQL 8",
      "Maven",
      "Bootstrap 5",
      "Chart.js",
      "Docker"
    ],
    contribution:
      "Full-stack architecture and documentation in 23A31A0514/hcltech-mini-proj (controllers, DTOs, entities, repositories, services, static portals, and docs/).",
    applications:
      "University admin offices, examination cells, libraries, hospital OPD counters, banks, and citizen service centers."
  },
  {
    id: "medicheck-india",
    title: "Pediatric Cancer Prediction & Awareness (MediCheck India)",
    shortTitle: "MediCheck India",
    category: "AI/ML",
    categories: ["AI/ML", "Web Development"],
    badge: "Live Demo",
    image: "assets/projects/medicheck-india.svg",
    imageAlt: "MediCheck India pediatric cancer awareness and ML prototype preview",
    repoUrl: "https://github.com/23A31A0514/cancer_pred_system",
    demoUrl: "https://medicheck-india.surge.sh/",
    summary:
      "An awareness and early-screening prototype combining a multi-page web portal, interactive Highcharts India map, Python Dash analytics dashboard, and Scikit-learn ensemble classification experiments.",
    problem:
      "Low public awareness of early warning signs of childhood cancers often delays timely clinical consultation and medical screening.",
    solution:
      "Created an accessible educational web app (MediCheck India) featuring symptom-weighted risk screening, awareness guides, an interactive regional dashboard, and proof-of-concept ML experiments in Python.",
    features: [
      "Multi-page responsive web UI (Home, Prediction, Awareness, Help, Contact) deployed live on Surge.",
      "Symptom-weighted pediatric risk screening interface covering key warning indicators.",
      "Interactive India choropleth map and cancer-type breakdown built with Highcharts, Plotly, and Dash.",
      "Scikit-learn VotingClassifier experiments (Logistic Regression, Random Forest, Gradient Boosting, SVM, KNN) on synthetic symptom data.",
      "Augmented cell-image reference pipeline (Healthy vs. ALL) explored with PIL and BloodMNIST data files (educational prototype, not clinical diagnosis)."
    ],
    techStack: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Python",
      "Scikit-learn",
      "Dash",
      "Plotly",
      "Highcharts",
      "Pandas"
    ],
    contribution:
      "End-to-end frontend deployment, interactive data visualizations, and ML prototyping scripts in 23A31A0514/cancer_pred_system.",
    applications:
      "Healthcare awareness campaigns, educational ML demonstrations, and parent-friendly symptom guidance portals (non-diagnostic)."
  },
  {
    id: "rising-waters",
    title: "Rising Waters – ML Flood Prediction Web App",
    shortTitle: "Rising Waters",
    category: "AI/ML",
    categories: ["AI/ML", "Web Development"],
    badge: "ML + SDLC Docs",
    image: "assets/projects/rising-waters.svg",
    imageAlt: "Rising Waters machine learning flood prediction metrics and interface preview",
    repoUrl: "https://github.com/23A31A0514/rising-waters-a-machine-learning-model-flood-prediction",
    demoUrl: null,
    summary:
      "A machine learning early-warning application that analyzes historical weather and seasonal rainfall data using XGBoost and serves real-time flood risk predictions through a Flask web interface.",
    problem:
      "Sudden severe flooding threatens lives, agriculture, and infrastructure; communities need lightweight forecasting tools built from accessible meteorological indicators.",
    solution:
      "Trained and compared Decision Tree, Random Forest, KNN, and XGBoost classifiers using StandardScaler preprocessing, persisted the final model with Joblib, and deployed it behind a clean Flask prediction app with full SDLC documentation.",
    features: [
      "Evaluates 10 climatic and seasonal rainfall inputs (temperature, humidity, cloud cover, annual and seasonal rainfall).",
      "StandardScaler preprocessing pipeline and multi-model comparison concluding with XGBoost.",
      "Reported README metrics: ~96% accuracy, 1.0 precision, 0.66 recall, confusion matrix [[26, 0], [1, 2]].",
      "Flask web UI serving instant flood-chance vs. no-chance prediction screens via Joblib-serialized artifacts.",
      "Accompanied by complete SDLC phase documents (ideation, DFDs, architecture, UAT, test cases) and project demo video."
    ],
    techStack: [
      "Python",
      "XGBoost",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Flask",
      "Joblib",
      "Jupyter Notebook"
    ],
    contribution:
      "ML training notebook, serialized model artifacts, Flask inference server, and complete SDLC documentation in GitHub repo.",
    applications:
      "Early-warning decision support, disaster-preparedness planning, and regional rainfall risk assessment."
  },
  {
    id: "campus-bot",
    title: "Campus Bot – AI Ignite Hackathon Assistant",
    shortTitle: "Campus Bot",
    category: "AI/ML",
    categories: ["AI/ML"],
    badge: "Live Demo · GenAI",
    image: "assets/projects/campus-bot.svg",
    imageAlt: "Campus Bot AI Ignite Hackathon streaming chat interface preview",
    repoUrl: "https://github.com/23A31A0514/aiignite_hackthon",
    demoUrl: "https://aiignitehackthon-ttqlcszhix7fvjq4kxr64f.streamlit.app/",
    summary:
      "A domain-restricted conversational AI assistant built for the AI Ignite Hackathon using Streamlit and the Google GenAI SDK to stream instant, campus-focused answers for students.",
    problem:
      "Students frequently search across scattered notices and portals for routine information on exams, departments, timetables, placements, hostels, and library regulations.",
    solution:
      "Developed a lightweight Streamlit chat interface powered by Gemini (gemini-3-flash-preview) with streaming responses, high-level thinking configuration, session chat history, and strict campus-only system guardrails.",
    features: [
      "Real-time token streaming via google-genai SDK generate_content_stream for responsive UX.",
      "Domain-scoped system prompt covering campus life, exams, timetables, faculty, placements, hostel, and library.",
      "Built-in off-topic guardrail politely declines non-campus prompts to keep answers focused.",
      "Persistent per-session chat history built with Streamlit chat components.",
      "Deployed live on Streamlit Community Cloud with environment-managed API keys."
    ],
    techStack: [
      "Python",
      "Streamlit",
      "Google GenAI SDK",
      "Gemini API",
      "Prompt Engineering"
    ],
    contribution:
      "Application implementation, guardrail prompt design, streaming integration, and live Streamlit deployment in 23A31A0514/aiignite_hackthon.",
    applications:
      "College student helpdesks, orientation chatbots, and domain-bounded institutional FAQ assistants."
  },
  {
    id: "vehicle-fuel-theft",
    title: "Vehicle & Fuel Theft Detection System",
    shortTitle: "Vehicle & Fuel Theft IoT",
    category: "IoT",
    categories: ["IoT"],
    badge: "Expo Winner",
    image: "assets/projects/vehicle-theft-iot.svg",
    imageAlt: "Vehicle and Fuel Theft Detection ESP32 hardware architecture diagram",
    repoUrl: "https://github.com/23A31A0514/vehicle-and-fuel-theft-detection",
    demoUrl: null,
    summary:
      "An embedded ESP32 security system that detects fuel siphoning and unauthorized tampering by monitoring HW-611 I2C pressure drops and vibration pulses, triggering a latched buzzer alert.",
    problem:
      "Fuel siphoning and parked-vehicle tampering cause significant financial losses, especially in commercial fleets and unattended parking areas.",
    solution:
      "Programmed an ESP32 microcontroller in C++/Arduino to calibrate baseline tank pressure via I2C (HW-611 sensor), monitor vibration events within a timed window, and latch a buzzer alarm until manually disarmed.",
    features: [
      "Baseline pressure calibration at startup using an HW-611 pressure sensor over I2C (SDA GPIO 21, SCL GPIO 22).",
      "Pressure-drop threshold trigger (>10.0 threshold) detects sudden fuel-level tampering while armed.",
      "Digital vibration pulse detection (GPIO 4) with a 3-second detection window for physical interference alerts.",
      "Physical Arm/Disarm switch (GPIO 5) safely resets latched alarm state and pulse counters.",
      "Recognized as Innovexa-2K26 Project Expo Winner (certificate pending Google Drive sync)."
    ],
    techStack: [
      "C++",
      "Arduino / ESP32",
      "Wire (I2C)",
      "HW-611 Sensor",
      "Vibration Sensor",
      "Embedded Systems"
    ],
    contribution:
      "ESP32 firmware logic, sensor calibration, latched alarm control, and serial diagnostics in 23A31A0514/vehicle-and-fuel-theft-detection.",
    applications:
      "Personal vehicles, commercial trucking fleets, agricultural machinery, and unattended backup generators."
  }
];

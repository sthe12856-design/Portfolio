/* PROJECTS DATA: add a project by copying one object below. No HTML changes needed.
   type:         "personal" or "research" (can show demo/video/repo) or "client" (case study only, never a demo or repo)
   image:        screenshot path, e.g. "assets/img/my-project.jpg" (blur anything sensitive first)
   videoUrl:     optional screen recording (.mp4/.webm file in assets/video/) used instead of the image
   demoUrl, githubUrl, caseStudyUrl: optional; buttons only appear when filled in
   Everything below is taken from your CV. Roles, outcomes and links marked TODO are for you to fill in. */
const PROJECTS = [
  {
    title: "Phishing Email Detection for SMEs",
    summary: "A lightweight machine learning framework for detecting phishing emails on resource-constrained devices used by small and medium enterprises. Trained and evaluated on a Kaggle dataset of about 82,000 emails and written up as an IEEE-style research paper.",
    stack: ["Machine Learning"],        // TODO: add the languages and libraries you used
    role: "Developer",
    type: "research",
    image: "", videoUrl: "", demoUrl: "", githubUrl: "", caseStudyUrl: ""
    // TODO: add results (only figures you are happy to publish) and the paper/publication status once decided.
    // TODO: Gmail API demo is planned but NOT built yet. When it exists, put its link in demoUrl or its recording in videoUrl.
  },
  {
    title: "Face Recognition Attendance System",
    summary: "Automated attendance using real-time face detection, with a Flask web interface for processing and logging.",
    stack: ["Python", "Flask", "OpenCV", "Machine Learning"],
    role: "Developer",                 // TODO: confirm your role (solo or team?)
    type: "personal",
    image: "", videoUrl: "", demoUrl: "", githubUrl: "", caseStudyUrl: ""   // TODO: add screenshot/video + GitHub link
  },
  {
    title: "Campus Security Alert",
    summary: "Mobile app for reporting campus emergencies, with a panic button and real-time notifications to security control.",
    stack: ["Android Studio", "Java", "Firebase"],
    role: "Developer",                 // TODO: confirm your role
    type: "personal",
    image: "", videoUrl: "", demoUrl: "", githubUrl: "", caseStudyUrl: ""   // TODO: add screenshot/video + GitHub link
  },
  {
    title: "MzansiBuilds",
    summary: "Developer showcase platform built to a deadline for the Derivco full-stack coding challenge.",
    stack: ["Flask", "SQLite", "SQLAlchemy", "Bootstrap"],
    role: "Developer",                 // TODO: confirm your role
    type: "personal",
    image: "", videoUrl: "", demoUrl: "", githubUrl: "", caseStudyUrl: ""   // TODO: add screenshot/video + GitHub link
  },
  {
    title: "Incident Reporting System",
    summary: "Incident reporting with real-time notifications and device-based sign-in that needs an authorised-device approval.",
    stack: ["Django Channels", "Redis", "FingerprintJS"],
    role: "Developer at DMC Agency",
    type: "client",
    image: "", videoUrl: "", demoUrl: "", githubUrl: "", caseStudyUrl: ""   // TODO: write case study (problem, outcome, blurred screenshots)
  },
  {
    title: "Vehicle Tracking and Digital Scanning",
    summary: "Designed the Azure infrastructure for a logistics client's vehicle tracking and scanning solution, with data sovereignty and POPIA in mind.",
    stack: ["Azure", "PostgreSQL", "Blob Storage", "Redis Cache", "Service Bus"],
    role: "Solution designer at DMC Agency",
    type: "client",
    image: "", videoUrl: "", demoUrl: "", githubUrl: "", caseStudyUrl: ""   // TODO: write case study (problem, outcome, diagram)
  }
];

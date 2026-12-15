/* PROJECTS DATA: add a project by copying one object below. No HTML changes needed.
   title, summary (one line), stack (tags), role
   status:       "Demo" | "Hackathon prototype" | "Personal project" | "Research project" | "Case study"
                 "Case study" = client/employer work: never shows a video, demo or repo.
   thumbnail:    "assets/images/projects/<slug>/thumbnail.webp" (under 200 KB)
   videoUrl:     "assets/videos/<name>.mp4" or an unlisted YouTube link (empty shows "Video coming soon")
   repoUrl, demoUrl, caseStudyUrl: optional; buttons appear only when filled in */
const PROJECTS = [
  {
    title: "Phishing Email Detection for SMEs",
    summary: "Lightweight machine learning framework for detecting phishing emails on SMEs' resource-constrained devices, trained on a Kaggle dataset of about 82,000 emails.",
    stack: ["Machine Learning"],          // TODO: languages and libraries
    role: "Developer",
    status: "Research project",
    thumbnail: "", videoUrl: "", repoUrl: "", demoUrl: "", caseStudyUrl: ""
    // TODO: results (only figures you are happy to publish). Gmail API demo is NOT built yet.
  },
  {
    title: "DSAC Public Entities Reporting System",
    summary: "SITA GovTech 2026 prototype linking public entity funding to targets, evidence, review and early-warning alerts, with trigger-enforced audit logs and an advisory-only AI assistant.",
    stack: ["Django 5.2", "HTMX", "Alpine.js", "Tailwind", "Chart.js", "PostgreSQL", "Docker Compose", "Azure App Service", "GitHub Actions", "Azure Blob Storage", "OpenRouter"],
    role: "Developer",                     // TODO: confirm your role in the team
    status: "Hackathon prototype",
    thumbnail: "assets/images/projects/dsac-reporting/thumbnail.webp", videoUrl: "assets/videos/dsac-demo.mp4", repoUrl: "", demoUrl: "", caseStudyUrl: ""
  },
  {
    title: "Isulami",
    summary: "Funeral services website with plan comparison, a step-by-step online application with digital signature, branch location and client account login.",
    stack: ["Django", "PostgreSQL", "PayFast", "WhatsApp bot"],
    role: "Developer",
    status: "Demo",
    thumbnail: "assets/images/projects/isulami/thumbnail.webp", videoUrl: "assets/videos/isulami-walkthrough.mp4", repoUrl: "", demoUrl: "", caseStudyUrl: ""
  },
  {
    title: "MzansiBuilds",
    summary: "A \"build in public\" platform where developers share projects, track progress through stages, find collaborators and celebrate finished work.",
    stack: ["Python","Flask", "SQLite"],
    role: "Developer",
    status: "Personal project",
    thumbnail: "assets/images/projects/mzansibuilds/thumbnail.webp", videoUrl: "assets/videos/mzansibuilds-demo.mp4", repoUrl: "", demoUrl: "", caseStudyUrl: ""
  },
  {
    title: "Incident Reporting System",
    summary: "Incident reporting with real-time notifications and device-based sign-in that needs authorised-device approval.",
    stack: ["Django Channels", "Redis", "FingerprintJS"],
    role: "Developer at DMC Agency",       // TODO: confirm your role
    status: "Case study",
    thumbnail: "", videoUrl: "", repoUrl: "", demoUrl: "", caseStudyUrl: ""
    // TODO: problem, outcome, blurred screenshots
  },
  {
    title: "Vehicle Tracking and Digital Scanning",
    summary: "Azure infrastructure design for a vehicle tracking and scanning solution in logistics, with data sovereignty and POPIA in mind.",
    stack: ["Azure", "PostgreSQL", "Blob Storage", "Redis Cache", "Service Bus"],
    role: "Solution designer at DMC Agency",   // TODO: confirm your role
    status: "Case study",
    thumbnail: "", videoUrl: "", repoUrl: "", demoUrl: "", caseStudyUrl: ""
    // TODO: problem, outcome, blurred screenshots
  }
];

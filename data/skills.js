/* SKILLS DATA: the only file you edit to add or remove a skill.
   name:     label shown on the chip
   icon:     file in assets/icons/ (SVG logos from devicon / simple-icons)
   category: chips are grouped under these headings, in the order they first appear
   mono:     true for logos that are black/dark, so they get inverted on the dark theme */
const SKILLS = [
  { name: "Python",             icon: "python.svg",     category: "Languages" },
  { name: "C#",                 icon: "csharp.svg",     category: "Languages" },

  { name: "Django",             icon: "django.svg",     category: "Backend", mono: true },
  { name: "Flask",              icon: "flask.svg",      category: "Backend", mono: true },
  { name: ".NET",               icon: "dotnetcore.svg", category: "Backend" },
  { name: "WhatsApp Business API", icon: "whatsapp.svg", category: "Backend" },

  { name: "Angular",            icon: "angular.svg",    category: "Frontend" },

  { name: "Azure",              icon: "azure.svg",      category: "Cloud and Data" },
  { name: "PostgreSQL",         icon: "postgresql.svg", category: "Cloud and Data" },

  { name: "Git",                icon: "git.svg",        category: "Tools" },
  { name: "Postman",            icon: "postman.svg",    category: "Tools" },
  { name: "VS Code",            icon: "vscode.svg",     category: "Tools" }
];

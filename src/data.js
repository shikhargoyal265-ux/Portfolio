export const DATA = {
  name: "Shikhar Goyal",
  titles: ["IT Undergraduate", "Java Programmer", "Aspiring Software Engineer"],
  location: "Dehradun, Uttarakhand, India",
  phone: "8218168970",
  email: "shikhargoyal265@gmail.com",
  objective:
    "To secure an entry-level position in the IT sector where I can apply my foundational knowledge of programming, databases, and system operations while gaining practical experience and contributing effectively to organizational goals.",
  education: [
    {
      degree: "B.Tech in Information Technology",
      institution: "DIT University, Dehradun",
      year: "Currently in 2nd Year (4th Semester)",
    },
    {
      degree: "Class XII",
      institution: "Raja Rammohan Roy Academy, Dehradun",
      year: "Completed",
    },
  ],
  skills: {
    Languages: [{ name: "C", level: 65 }, { name: "Java", level: 75 }],
    "Core Subjects": [
      { name: "Data Structures & Algorithms", level: 70 },
      { name: "Design & Analysis of Algorithms", level: 60 },
    ],
    Database: [{ name: "SQL (CRUD)", level: 65 }],
    Tools: [{ name: "MS Excel", level: 70 }, { name: "MS PowerPoint", level: 75 }],
    Concepts: [{ name: "Operating Systems", level: 50 }],
  },
  soft: ["Problem-solving", "Teamwork", "Quick learner", "Communication"],
  projects: [
    {
      name: "Tic-Tac-Toe Game",
      stack: "Java",
      description:
        "A classic two-player game built from scratch — the game logic, turn handling, and win detection are all hand-coded, with a simple console interface for user interaction.",
    },
    {
      name: "University Portal",
      stack: "SQL",
      description:
        "A lightweight database system modeling university records, supporting insertion, update, and retrieval operations through structured queries.",
    },
  ],
  certifications: ["One-Year Basic Computer Course"],
  quote: "Quick learner. Steady builder. Always compiling the next idea.",
};

export const THEME = `
  :root{
    --color-primary:#141b3d;
    --color-primary-deep:#0a0e24;
    --color-accent:#3ddcff;
    --color-accent-soft:#7c9eff;
    --color-bg:#f6f5f1;
    --color-surface:#ffffff;
    --color-text:#141b3d;
    --color-muted:#5b6280;
    --color-line: rgba(20,27,61,0.12);
  }
`;

// All site content lives here. Edit this file; the page updates itself.
// Anything in [brackets] is a placeholder to replace before you publish.

export const profile = {
  name: "Spring Cheng",
  title: "Software Engineer",
  statement: "I build web, mobile, and desktop applications.",
  languages: "English and Mandarin",
  email: "springyicheng@gmail.com",
  github: "https://github.com/spring-cheng",
  linkedin: "https://www.linkedin.com/in/springcheng/",
  resume: "/resume.pdf", // put your PDF at public/resume.pdf
  about: [
    "I have a Computer Systems Technology diploma (Database Option) from BCIT. Recently I built the Conform Take feature for Boats Animator, an open source stop-motion animation app used in youth coding camps, and a cross-platform mobile app with React Native and Expo.",
    "Before moving into software, I spent over a year on Google knowledge graph localization and data validation, in a multilingual program covering 54 languages."
  ],
};

export type Project = {
  image?: string; // e.g. "/boats-animator.png" in the public folder
  title: string;
  stack: string;
  description: string;
  note?: string; // optional note to display below description
  links: { label: string; href: string }[];
  screenshots?: string[]; // e.g. ["/boats-animator/1.png", "/boats-animator/2.png"] in the public folder
};

export const projects: Project[] = [
  {
    title: "Requirements Authoring Tool for Medical-Device Software",
    stack: "Python, Streamlit, SQLite, OpenAI Codex",
    description: "Designed and demoed a prototype web app for authoring software requirements specifications for medical-device software, using AI-assisted development to implement it. Internal tool for a client in healthcare industry.",
    note: "*Details are confidential, but I'm happy to walk through the architecture in an interview.",
    links: [{ label: "", href: "" }],
  },
  {
    title: "Boats Animator: Open Source Stop-Motion Animation App",
    stack: "React, TypeScript, Redux, Electron, Node.js",
    description:
      "Built the Conform Take feature for an open source stop-motion animation app. It re-sequences takes that are out of order (gaps from deletions or reordering) so projects export cleanly to external video editors. Part of a 4-person BCIT capstone team for Byte Camp.",
    links: [{ label: "GitHub", href: "https://github.com/chloe-ek/boats-animator/tree/develop" }],
  },
  {
    title: "GuildScroll: Cross-Platform Mobile App",
    stack: "React Native, Expo, TypeScript, Node.js, Express.js, PostgreSQL",
    description: "Developed a cross-platform mobile app (iOS/Android) with React Native, Expo, and TypeScript, a networking platform for blue-collar professionals to connect and build business credibility",
    links: [{ label: "", href: "" }],
    screenshots: [
      "/projects/guildscroll/1.png",
      "/projects/guildscroll/2.png",
      "/projects/guildscroll/3.png",
      "/projects/guildscroll/4.png",
      "/projects/guildscroll/5.png",
      "/projects/guildscroll/6.png",
      "/projects/guildscroll/7.png",
      "/projects/guildscroll/8.png",
      "/projects/guildscroll/9.png",
      "/projects/guildscroll/10.png",
    ],
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Java", "SQL", "HTML5/CSS"] },
  { group: "AI & Frameworks", items: ["OpenAI API", "TinyLlama", "Django", "Node.js", "Express.js, React Native"] },
  { group: "Data & Analytics", items: ["PostgreSQL", "MySQL", "MS SQL Server", "MongoDB", "Power BI"] },
  { group: "Cloud, DevOps & Tools", items: ["AWS (S3, EC2, CloudFront, Route 53)", "Docker", "Git", "Firebase", "Jira", "Postman", "Agile"] },
];

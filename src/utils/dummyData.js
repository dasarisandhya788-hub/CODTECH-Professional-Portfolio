export const initialPortfolioData = {
  personal: {
    fullName: "Dasari Sandhya",
    title: "Full Stack Web Developer",
    bio: "Passionate and detail-oriented Full Stack Web Development Intern with a strong foundation in React, Node.js, and modern cloud technologies. Love building user-centric, responsive SaaS applications and solving complex engineering challenges.",
    email: "dasarisandhya@example.com",
    phone: "+91 98765 43210",
    location: "Hyderabad, India",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    profileImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80"
  },
  skills: [
    { id: "s1", name: "React.js", category: "Frontend" },
    { id: "s2", name: "JavaScript (ES6+)", category: "Frontend" },
    { id: "s3", name: "HTML5 & CSS3", category: "Frontend" },
    { id: "s4", name: "Bootstrap & Tailwind", category: "Frontend" },
    { id: "s5", name: "Node.js & Express", category: "Backend" },
    { id: "s6", name: "RESTful APIs", category: "Backend" },
    { id: "s7", name: "MongoDB", category: "Database" },
    { id: "s8", name: "SQL / PostgreSQL", category: "Database" },
    { id: "s9", name: "Git & GitHub", category: "Tools" },
    { id: "s10", name: "Vite & Webpack", category: "Tools" }
  ],
  education: [
    {
      id: "e1",
      institution: "Jawaharlal Nehru Technological University",
      degree: "Bachelor of Technology in Computer Science & Engineering",
      startDate: "2022",
      endDate: "2026",
      description: "Focusing on Software Engineering, Data Structures, Database Management Systems, and Web Application Architectures. Graduating with a CGPA of 9.2."
    },
    {
      id: "e2",
      institution: "State Board of Technical Education",
      degree: "Intermediate in MPC",
      startDate: "2020",
      endDate: "2022",
      description: "Completed higher secondary education with a major in Mathematics, Physics, and Chemistry, securing 97% marks."
    }
  ],
  projects: [
    {
      id: "p1",
      title: "Professional Portfolio SaaS",
      description: "A fully responsive, client-side SaaS portfolio builder that enables developers to edit, preview, toggle light/dark modes, and persist their professional profile data using LocalStorage.",
      tags: ["React", "Vite", "Bootstrap", "LocalStorage", "CSS3"],
      demoLink: "#",
      codeLink: "https://github.com"
    },
    {
      id: "p2",
      title: "Smart Task Management Dashboard",
      description: "A collaborative project planning app featuring drag-and-drop kanban boards, real-time analytics, user privilege levels, and notification triggers.",
      tags: ["React.js", "Node.js", "MongoDB", "Express", "Chart.js"],
      demoLink: "#",
      codeLink: "https://github.com"
    },
    {
      id: "p3",
      title: "E-Commerce Cloud Engine",
      description: "A serverless-driven online shopping portal complete with secure checkout, dynamic inventories, filter matrices, and customized seller dashboards.",
      tags: ["JavaScript", "Node.js", "REST APIs", "Bootstrap"],
      demoLink: "#",
      codeLink: "https://github.com"
    }
  ],
  certifications: [
    {
      id: "c1",
      name: "Full Stack Web Development Professional Certificate",
      authority: "CODTECH IT Solutions",
      date: "August 2026",
      credentialUrl: "https://codtech.com"
    },
    {
      id: "c2",
      name: "React - The Complete Guide",
      authority: "Udemy",
      date: "May 2026",
      credentialUrl: "https://udemy.com"
    }
  ]
};

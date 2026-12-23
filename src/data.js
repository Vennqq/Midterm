// Edit this file to update the site. Empty values ("") are hidden on the page.

export const profile = {
  name: "Venn Angelo Rocafort",
  role: "BS Information Technology student",
  school: "Cavite State University",
  intro:
    "I'm an Information Technology student at Cavite State University. I build responsive web apps with React and Tailwind CSS.",
  email: "vennangelo3456@gmail.com",
  github: "https://github.com/Vennqq",
  linkedin: "", // Paste your LinkedIn URL here and the link appears.
  cv: "", // Put cv.pdf in the "public" folder, set this to "/cv.pdf", and the button appears.
}

export const about = [
  "I like working on the part of an app that people see and touch: layouts, buttons, forms and the small responses that show something worked.",
  "In my group projects I've been the Frontend Developer and the UI Developer, working on Tailwind CSS layouts, task groups and responsive design. On my own I've built a calculator and a to-do list from scratch.",
]

export const facts = [
  ["Course", "BS Information Technology"],
  ["University", "Cavite State University"],
  ["Subject", "DCIT 26, Application Development and Emerging Technologies"],
  ["Team roles", "Frontend Developer, UI Developer"],
]

// The wording is copied from my DCIT 26 laboratory pages.
export const cvsu = {
  vision: "The premier university in historic Cavite globally recognized for excellence in character development, academics, research, innovation and sustainable community engagement.",
  mission: "Cavite State University shall provide excellent, equitable, and relevant educational opportunities in the arts, sciences, and technology through quality instruction and responsive research and development activities. It shall produce professional, skilled, and morally upright individuals for global competitiveness.",
  source: "https://cvsu.edu.ph/mission-vision-objectives/",
}

// Projects are filtered by "category". Screenshots are in public/projects.
export const projects = [
  {
    id: "tdlaz",
    title: "TDLAZ",
    category: "Team",
    course: "DCIT 26, Laboratory 4",
    role: "UI Developer",
    summary: "A to-do app with task groups, a dashboard and user profiles loaded from an online API.",
    details:
      "TDLAZ brings single to-dos and grouped tasks together on one dashboard. I worked on the Tailwind CSS layout, the task groups and the responsive design in a team of four.",
    features: [
      "Sort tasks into groups such as School Activities and Projects",
      "See total, completed and pending tasks on the dashboard",
      "Keep tasks after a refresh with local storage",
      "Show loading and error messages when data comes from the API",
    ],
    tools: ["React", "Tailwind CSS", "Zustand", "Axios", "React Router"],
    image: "/projects/tdlaz.png",
    imageAlt: "TDLAZ dashboard with task counts and a list of tasks",
    link: "https://lab4tdlaz.vercel.app",
    code: "https://github.com/Elydia04/lab4tdlaz",
  },
  {
    id: "todolist",
    title: "TodoList",
    category: "Team",
    course: "DCIT 26, Laboratory 3",
    role: "Frontend Developer",
    summary: "A to-do app for students, split into pages for tasks, groups, a guide and the team.",
    details:
      "TodoList was our first app with more than one page. Tasks and groups are shared across every page, so a change in one place shows up everywhere. I was the Frontend Developer in a team of four.",
    features: [
      "Move between pages without reloading the site",
      "Create and delete your own task groups",
      "Check finished and pending tasks on the dashboard",
    ],
    tools: ["React", "Tailwind CSS", "React Router"],
    image: "/projects/todolist.png",
    imageAlt: "TodoList home page with the heading Organize Your Day, One Task At A Time",
    link: "https://lab3-td-list-router.vercel.app",
    code: "https://github.com/Elydia04/Lab3TDListRouter",
  },
  {
    id: "focus",
    title: "CvSU Focus",
    category: "Individual",
    course: "DCIT 26, Laboratory 2",
    role: "",
    summary: "A to-do list for planning the day and seeing how much is left to finish.",
    details:
      "CvSU Focus keeps daily tasks in one place. The counters and progress bar update as soon as a task is added, finished or deleted.",
    features: [
      "Add tasks, mark them done and delete them",
      "Filter by All, Not Done or Done",
      "Clear all completed tasks at once",
    ],
    tools: ["React", "Tailwind CSS"],
    image: "/projects/focus.png",
    imageAlt: "Task list with a progress bar and counts of total, not done and done tasks",
    link: "/projects/focus.html",
    code: "https://github.com/Vennqq/Venn_New_Lab1",
  },
  {
    id: "calculator",
    title: "Calculator",
    category: "Individual",
    course: "DCIT 26, Laboratory 1",
    role: "",
    summary: "A calculator for everyday arithmetic that works by click, tap or keyboard.",
    details:
      "The Calculator works out a full expression in the correct order, so multiplication and division come before addition and subtraction.",
    features: [
      "Add, subtract, multiply and divide, with decimals",
      "Type with the keyboard: Enter solves, Backspace deletes, Escape clears",
      "Clear messages for mistakes such as dividing by zero",
    ],
    tools: ["React", "Tailwind CSS"],
    image: "/projects/calculator.png",
    imageAlt: "Green calculator showing the expression 1250 times 4",
    link: "/projects/calculator.html",
    code: "https://github.com/Vennqq/Venn_New_Lab1",
  },
]

export const learning = [
  ["Laboratory 1", "Calculator", "React state, keyboard events and handling wrong input"],
  ["Laboratory 2", "CvSU Focus", "Lists, filters and splitting a page into components"],
  ["Laboratory 3", "TodoList", "Several pages with React Router, and working in a team"],
  ["Laboratory 4", "TDLAZ", "Shared state with Zustand, saved data and an online API"],
]

export const education = [
  { title: "BS Information Technology", place: "Cavite State University", period: "2024 to present" },
  { title: "Senior High School", place: "Tanza National Trade School", period: "2022 to 2024" },
]

export const skills = [
  ["Build with", ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS"]],
  ["Used in team projects", ["React Router", "Zustand", "Axios"]],
  ["Tools", ["Vite", "Git", "GitHub", "Vercel"]],
]


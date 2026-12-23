// Edit this file to update the site. Replace everything in [square brackets].

export const profile = {
  name: "Venn Angelo Rocafort",
  role: "BS Information Technology student",
  school: "Cavite State University",
  email: "vennangelo3456@gmail.com",
  github: "https://github.com/Vennqq",
  linkedin: "", // Paste your LinkedIn URL here and the link appears.
  cv: "", // Put cv.pdf in a "public" folder, set this to "/cv.pdf", and the button appears.
}

export const about = [
  "I'm an Information Technology student at Cavite State University. I build responsive interfaces with React and Tailwind CSS.",
  "[Add two or three sentences about yourself: your interests, what you're learning, and the work you want to do.]",
]

// Short summaries, not the official text. Paste the official wording here if your instructor requires it.
export const cvsu = {
  vision:
    "To be a leading university in historic Cavite, recognized worldwide for character development, academics, research, innovation and sustainable community engagement.",
  mission:
    "To give students fair access to quality education in the arts, sciences and technology, backed by research and development, and to form skilled graduates of good character.",
  source: "https://cvsu.edu.ph/mission-vision-objectives/",
}

// Projects are filtered by "category". Pages and screenshots are in public/projects.
export const projects = [
  {
    id: "focus",
    title: "CvSU Focus",
    category: "Productivity",
    course: "DCIT 26, Laboratory 2",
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
  },
  {
    id: "calculator",
    title: "Calculator",
    category: "Utility",
    course: "DCIT 26, Laboratory 1",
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
  },
]

export const education = [
  {
    title: "BS Information Technology",
    place: "Cavite State University",
    period: "[Start year] to present",
  },
  {
    title: "Senior High School",
    place: "[School name and strand]",
    period: "[Years attended]",
  },
]

export const skills = ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Vite", "GitHub"]

export const checklist = [
  "Build a responsive page with Tailwind CSS",
  "Split an interface into React components",
  "Validate a form in the browser",
  "Save data with local storage",
  "Publish a project on Vercel",
]

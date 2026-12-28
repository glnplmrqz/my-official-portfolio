export const skillGroups = [
  {
    name: "Frontend",
    items: [
      { name: "HTML", image: "/images/html.png" },
      { name: "CSS", image: "/images/css.png" },
      { name: "JavaScript", image: "/images/javascript.png" },
      { name: "React", image: "/images/react.png" },
      { name: "Bootstrap", image: "/images/bootstrap.png" },
    ],
  },

  {
    name: "Backend",
    items: [
      { name: "C", image: "/images/C.png" },
      { name: "C++", image: "/images/C++.png" },
      { name: "C#", image: "/images/C-Sharp.png" },
      { name: "Java", image: "/images/Java.png" },
      { name: "Python", image: "/images/Python.png" },
      { name: "PHP", image: "/images/php.png" },
    ],
  },

  {
    name: "Tools & Workflow",
    items: [
      { name: "GitHub", image: "/images/github.png" },
      { name: "Git", image: "/images/git.png" },
      { name: "Canva", image: "/images/canva.png" },
      { name: "Vercel", image: "/images/vercel.png" },
      { name: "VS Code", image: "/images/vscode.png" },
    ],
  },
].map((group) => ({
  ...group,
  items: [...group.items].sort((a, b) => a.name.localeCompare(b.name)),
}));
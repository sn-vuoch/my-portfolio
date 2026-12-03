import ProjectCard from "../components/ProjectCard";
const projects = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
    title: "Portfolio Website",
    description:
      "A modern personal portfolio website to showcase my projects and skills.",
    skills: ["React", "Tailwind CSS", "JavaScript"],
    link: "https://example.com",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800",
    title: "E-commerce Website",
    description:
      "An online shopping platform with a clean UI and responsive design.",
    skills: ["React", "Node.js", "MongoDB"],
    link: "https://example.com",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
    title: "Dashboard UI",
    description:
      "A responsive analytics dashboard for visualizing business data.",
    skills: ["React", "Tailwind CSS", "Chart.js"],
    link: "https://example.com",
  },
];

function Project({ className }) {
  return (
    <div className={`font-outfit px-35 mt-10 ${className}`}>
      <h1 className="text-5xl font-bold text-gray-950 mb-8 dark:text-white">
        Select Works.
      </h1>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </div>
    </div>
  );
}

export default Project;

import ProjectCard from "@/components/ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "Todo App",
      description: "Task management app using React and Redux.",
      image: "/projects/project1.png",
      github: "https://github.com/yourrepo",
    },
    {
      title: "Book Store",
      description: "Book management system with dashboard.",
      image: "/projects/project2.png",
      github: "https://github.com/yourrepo",
    },
  ];

  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold text-center mb-10">My Projects</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </main>
  );
}

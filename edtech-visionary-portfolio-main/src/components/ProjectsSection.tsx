import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import demoImg from "@/assets/project-demo.jpg";
import attendanceImg from "@/assets/project-attendance.jpg";
import automationImg from "@/assets/project-automation.jpg";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Employee Tracker (MERN)",
      description:
        "Admin dashboard to track employee clock-in and clock-out activity with role-based access and real-time data handling.",
      image: attendanceImg,
      tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
      demoLink: "https://nxtwave-frontend-eight.vercel.app/login",
      githubLinks: [
        {
          label: "Frontend",
          url: "https://github.com/bhaskar20000/employee_tracker_frontend",
        },
        {
          label: "Backend",
          url: "https://github.com/bhaskar20000/employee_tracker_backend",
        },
      ],
    },
    {
      title: "Notes App (MERN)",
      description:
        "A secure notes application with JWT authentication, theme switching, and protected routes for saved notes.",
      image: demoImg,
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
      demoLink: "https://notes-frontend-jun.vercel.app/login",
      githubLinks: [
        {
          label: "Frontend",
          url: "https://github.com/bhaskar20000/notesFrontendJun",
        },
        {
          label: "Backend",
          url: "https://github.com/bhaskar20000/notesBackJun",
        },
      ],
    },
    {
      title: "Routix Delivery Manager",
      description:
        "Real-time delivery management platform designed for customers, delivery partners, and administrators.",
      image: automationImg,
      tech: ["React.js", "Node.js", "Express.js"],
      demoLink: "https://routix-frontend.vercel.app/",
      githubLinks: [
        {
          label: "Repository",
          url: "https://github.com/bhaskar20000/QuickDrop_routix",
        },
      ],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">
          Featured Projects
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden group">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <Button size="icon" variant="secondary" className="rounded-full" asChild>
                    <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </Button>

                  {project.githubLinks.map((git, i) => (
                    <Button
                      key={i}
                      size="icon"
                      variant="secondary"
                      className="rounded-full"
                      asChild
                    >
                      <a href={git.url} target="_blank" rel="noopener noreferrer">
                        <Github className="w-5 h-5" />
                      </a>
                    </Button>
                  ))}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="secondary">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

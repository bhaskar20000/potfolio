import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import demoImg from "@/assets/project-demo.jpg";
import attendanceImg from "@/assets/project-attendance.jpg";
import automationImg from "@/assets/project-automation.jpg";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Demo Scheduler App",
      description: "A comprehensive React application integrated with Google Apps Script for managing offline demo sessions. Features include automated scheduling, student notifications, and real-time availability tracking.",
      image: demoImg,
      tech: ["React.js", "Google Apps Script", "JavaScript", "CSS"],
      demoLink: "#",
      githubLink: "https://github.com/vijay-mentor",
    },
    {
      title: "Attendance Tracker",
      description: "Full-stack web application for tracking mentor attendance and monitoring student learning progress. Includes analytics dashboards, automated reports, and data visualization.",
      image: attendanceImg,
      tech: ["React.js", "MongoDB", "Node.js", "Chart.js"],
      demoLink: "#",
      githubLink: "https://github.com/vijay-mentor",
    },
    {
      title: "n8n Automation Workflow",
      description: "Intelligent automation system that checks faculty worklogs and sends daily reports via email. Streamlines administrative tasks and improves team productivity.",
      image: automationImg,
      tech: ["n8n", "Google Sheets", "Gmail API", "JavaScript"],
      demoLink: "#",
      githubLink: "https://github.com/vijay-mentor",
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
                  <Button
                    size="icon"
                    variant="secondary"
                    className="rounded-full"
                    asChild
                  >
                    <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </Button>
                  <Button
                    size="icon"
                    variant="secondary"
                    className="rounded-full"
                    asChild
                  >
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                      <Github className="w-5 h-5" />
                    </a>
                  </Button>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>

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

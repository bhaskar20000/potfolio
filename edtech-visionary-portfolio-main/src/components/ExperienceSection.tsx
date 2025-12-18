import { Briefcase, Code } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Software Developer & Technical Mentor",
      company: "NxtWave Institute of Advanced Technologies",
      period: "May 2025 – Present",
      icon: Briefcase,
      responsibilities: [
        "Developing full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js)",
        "Mentoring aspiring software developers in JavaScript, React, Node.js, and backend fundamentals",
        "Guiding students through real-world projects, debugging sessions, and best coding practices",
        "Explaining complex software concepts in a simple and practical manner",
        "Collaborating with internal teams to improve learning platforms and technical content",
      ],
    },
    {
      title: "Full-Stack Developer (Projects)",
      company: "Academic & Internal Projects",
      period: "2025 – Present",
      icon: Code,
      responsibilities: [
        "Built responsive and dynamic web applications using React.js and modern CSS",
        "Implemented REST APIs using Node.js and Express.js",
        "Worked with MongoDB for database design and data management",
        "Followed clean code principles and version control using Git",
        "Focused on real-world problem solving through hands-on development",
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">
          Experience
        </h2>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/30" />

          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`relative mb-16 animate-fade-in-up ${
                index % 2 === 0 ? "md:pr-1/2" : "md:pl-1/2 md:ml-auto"
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-start gap-6">
                {/* Timeline Icon */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center shadow-lg">
                    <exp.icon className="w-8 h-8 text-primary-foreground" />
                  </div>
                </div>

                {/* Content Card */}
                <div className="flex-1 bg-card p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold mb-1">{exp.title}</h3>
                    <p className="text-primary font-semibold">{exp.company}</p>
                    <p className="text-sm text-muted-foreground">{exp.period}</p>
                  </div>

                  <ul className="space-y-2">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex} className="flex gap-3">
                        <span className="text-primary mt-1.5">•</span>
                        <span className="text-foreground">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;

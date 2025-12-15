import { Briefcase, Zap } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "EdTech Mentor",
      company: "NxtWave Institute of Advanced Technologies",
      period: "2020 - Present",
      icon: Briefcase,
      responsibilities: [
        "Mentoring 100+ students in software development and programming fundamentals",
        "Focusing on student mental health and motivation through personalized support",
        "Building automation tools to streamline reporting and analytics",
        "Designing curriculum materials that simplify complex technical concepts",
      ],
    },
    {
      title: "Automation Engineer",
      company: "Side Projects & Freelance",
      period: "2021 - Present",
      icon: Zap,
      responsibilities: [
        "Designed n8n workflows to automate repetitive educational processes",
        "Integrated Google Sheets and Gmail APIs for automated report delivery",
        "Reduced manual work by 60% through intelligent automation solutions",
        "Created custom dashboards for real-time data visualization",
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

import { Code2, Users, Brain } from "lucide-react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Technical Skills",
      icon: Code2,
      skills: [
        { name: "React.js", level: 90 },
        { name: "Node.js", level: 85 },
        { name: "JavaScript", level: 95 },
        { name: "MongoDB", level: 80 },
        { name: "Google Apps Script", level: 88 },
        { name: "n8n Automation", level: 85 },
      ],
    },
    {
      title: "Teaching & Leadership",
      icon: Users,
      skills: [
        { name: "Mentorship", level: 95 },
        { name: "Communication", level: 92 },
        { name: "Curriculum Design", level: 88 },
        { name: "Problem Simplification", level: 93 },
      ],
    },
    {
      title: "Soft Skills",
      icon: Brain,
      skills: [
        { name: "Empathy", level: 95 },
        { name: "Collaboration", level: 90 },
        { name: "Student Motivation", level: 93 },
        { name: "Analytical Thinking", level: 89 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">
          Skills & Expertise
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={categoryIndex}
              className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all animate-fade-in-up"
              style={{ animationDelay: `${categoryIndex * 0.2}s` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <category.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">{category.title}</h3>
              </div>

              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

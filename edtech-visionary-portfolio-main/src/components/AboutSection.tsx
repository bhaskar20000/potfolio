import { Code, Heart, Sparkles } from "lucide-react";

const AboutSection = () => {
  const interests = [
    { icon: Code, label: "MERN Stack Development" },
    { icon: Heart, label: "Mentoring & Student Growth" },
    { icon: Sparkles, label: "Building Real-World Projects" },
  ];

  return (
    <section id="about" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">
          About Me
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-slide-in-right">
            <p className="text-lg leading-relaxed text-foreground">
              I’m a <strong>Software Developer & Technical Mentor</strong> working in the EdTech space,
              focused on building full-stack web applications using the MERN stack and guiding
              aspiring developers through real-world software development practices.
            </p>

            <p className="text-lg leading-relaxed text-foreground">
              Since starting my professional journey in <strong>May 2025</strong>, I’ve been actively
              involved in developing scalable applications, implementing authentication systems,
              and mentoring students in JavaScript, React.js, Node.js, and backend fundamentals.
            </p>

            <p className="text-lg leading-relaxed text-foreground">
              I enjoy simplifying complex concepts, promoting clean code practices, and helping
              learners gain confidence by working on practical, industry-relevant projects.
            </p>
          </div>

          {/* Right Content */}
          <div className="pt-6">
            <h3 className="text-2xl font-semibold mb-6">What I Enjoy</h3>
            <div className="grid gap-4">
              {interests.map((interest, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 p-4 bg-card rounded-lg shadow-md hover:shadow-lg transition-all hover:translate-x-2"
                >
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <interest.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className="text-lg font-medium">{interest.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

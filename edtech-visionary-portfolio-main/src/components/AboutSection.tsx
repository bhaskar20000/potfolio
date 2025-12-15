import { Code, Heart, Sparkles } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const AboutSection = () => {
  const interests = [
    { icon: Code, label: "Mentoring & Teaching" },
    { icon: Heart, label: "Student Well-being" },
    { icon: Sparkles, label: "Automation & Innovation" },
  ];

  return (
    <section id="about" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">
          About Me
        </h2>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-slide-in-left">
            <img
              src={profileImg}
              alt="Vijay Bhaskar"
              className="rounded-2xl shadow-2xl w-full max-w-md mx-auto"
            />
          </div>

          <div className="space-y-6 animate-slide-in-right">
            <p className="text-lg leading-relaxed text-foreground">
              I'm a software development mentor working in the EdTech sector. My mission is to empower 
              students by simplifying complex concepts, promoting mental well-being, and driving growth 
              through technology and compassion.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground">
              With over 5 years of experience in education technology, I've helped hundreds of students 
              navigate their learning journeys while building innovative tools that streamline educational 
              processes and enhance the learning experience.
            </p>

            <div className="pt-6">
              <h3 className="text-2xl font-semibold mb-6">What I Love</h3>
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
      </div>
    </section>
  );
};

export default AboutSection;

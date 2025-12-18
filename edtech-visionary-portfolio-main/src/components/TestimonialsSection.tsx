import { useState, useEffect } from "react";
import { Code, Layers, Briefcase } from "lucide-react";

const HighlightsCarousel = () => {
  const slides = [
    {
      title: "Technical Skills",
      icon: Code,
      items: [
        "JavaScript (ES6+)",
        "React.js & Hooks",
        "Node.js & Express.js",
        "MongoDB & REST APIs",
        "HTML, CSS, Tailwind CSS",
        "Git & GitHub",
      ],
    },
    {
      title: "Projects",
      icon: Layers,
      items: [
        "Full-Stack MERN Applications",
        "Student Learning Management Features",
        "Authentication & Authorization Systems",
        "REST API Development",
        "Responsive UI Dashboards",
      ],
    },
    {
      title: "Experience",
      icon: Briefcase,
      items: [
        "Software Developer & Mentor at NxtWave (May 2025 – Present)",
        "Mentored aspiring developers in MERN stack",
        "Guided students through real-world projects",
        "Simplified complex concepts for beginners",
        "Collaborated on internal learning platforms",
      ],
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section id="highlights" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          Skills • Projects • Experience
        </h2>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-card rounded-3xl p-10 shadow-2xl relative overflow-hidden">
            {slides.map((slide, index) => {
              const Icon = slide.icon;
              return (
                <div
                  key={index}
                  className={`transition-all duration-500 ${
                    index === activeIndex
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 absolute inset-0 translate-x-10 pointer-events-none"
                  }`}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6">
                      <Icon className="w-8 h-8 text-primary-foreground" />
                    </div>

                    <h3 className="text-3xl font-bold mb-6">
                      {slide.title}
                    </h3>

                    <ul className="space-y-3 text-lg">
                      {slide.items.map((item, i) => (
                        <li key={i} className="flex justify-center gap-2">
                          <span className="text-primary">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-10">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-3 rounded-full transition-all ${
                    index === activeIndex
                      ? "bg-primary w-8"
                      : "bg-muted w-3"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HighlightsCarousel;

import { useState, useEffect } from "react";
import { Quote } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Student, NxtWave",
      content: "Vijay simplifies every concept like magic — he turns complex coding problems into clear steps. His teaching style makes learning enjoyable and accessible.",
      initials: "PS",
    },
    {
      name: "Rajesh Kumar",
      role: "Colleague",
      content: "A mentor who truly cares about student growth and mental well-being. Vijay goes above and beyond to ensure every student feels supported and motivated.",
      initials: "RK",
    },
    {
      name: "Anita Desai",
      role: "Admin",
      content: "His automation ideas have saved our team hours every week! Vijay's innovative approach to problem-solving has transformed our workflow efficiency.",
      initials: "AD",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section id="testimonials" className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">
          What People Say
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-card rounded-3xl p-12 shadow-2xl">
            <Quote className="absolute top-6 left-6 w-12 h-12 text-primary/20" />
            
            <div className="relative z-10">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`transition-all duration-500 ${
                    index === activeIndex
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 absolute inset-0 translate-y-4 pointer-events-none"
                  }`}
                >
                  <p className="text-xl md:text-2xl leading-relaxed mb-8 text-center">
                    "{testimonial.content}"
                  </p>

                  <div className="flex items-center justify-center gap-4">
                    <Avatar className="w-16 h-16 border-2 border-primary">
                      <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                        {testimonial.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-bold text-lg">{testimonial.name}</p>
                      <p className="text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Indicators */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeIndex ? "bg-primary w-8" : "bg-muted"
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

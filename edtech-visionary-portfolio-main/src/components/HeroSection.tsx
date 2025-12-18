import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/90 to-background/95" />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <img
              src="https://res.cloudinary.com/dpqt8338m/image/upload/v1765789127/Screenshot_2025-12-15_142405_tuthzs.png"
              alt="Vijay Bhaskar"
              className="w-40 h-40 rounded-full mx-auto object-cover border-4 border-primary shadow-lg animate-float"
            />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            Hi, I'm <span className="text-primary">Vijay Bhaskar</span> 👋
          </h1>
          
          <p className="text-2xl md:text-3xl mb-4 text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Empowering Learning Through Technology
          </p>
          
          <p className="text-xl md:text-2xl mb-12 text-muted-foreground animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            EdTech Mentor | Software Developer 
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <Button
              size="lg"
              className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all"
              onClick={() => scrollToSection("projects")}
            >
              View My Work
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-2 hover:bg-primary hover:text-primary-foreground transition-all"
              onClick={() => scrollToSection("contact")}
            >
              Contact Me
            </Button>
          </div>

          <button
            onClick={() => scrollToSection("about")}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
            aria-label="Scroll to about section"
          >
            <ArrowDown className="w-8 h-8 text-primary" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

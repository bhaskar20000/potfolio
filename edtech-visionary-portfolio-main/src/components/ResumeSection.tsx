import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const ResumeSection = () => {
  return (
    <section id="resume" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-card rounded-3xl p-12 shadow-xl animate-scale-in">
            <div className="mb-8">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="w-12 h-12 text-primary" />
              </div>

              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Resume
              </h2>

              <p className="text-xl text-muted-foreground mb-2">
                Software Developer & Technical Mentor
              </p>

              <p className="text-lg text-muted-foreground">
                MERN Stack • Real-World Projects • Student Mentorship
              </p>
            </div>

            <Button
              size="lg"
              className="text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all group"
              asChild
            >
              <a href="https://drive.google.com/file/d/1f9HzSd0o58AZFLbs-QG-4FYZ5GvondYx/view?usp=sharing" download>
                <Download className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                Download Resume
              </a>
            </Button>

            <p className="mt-6 text-sm text-muted-foreground">
              PDF format • Updated May 2025
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;

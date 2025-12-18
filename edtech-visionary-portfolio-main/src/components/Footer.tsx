import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-lg mb-2">
            © 2025 Vijay Bhaskar. All rights reserved.
          </p>
          <p className="text-sm opacity-80">
            Building scalable web solutions and empowering learners through technology
          </p>
        </div>
      </div>

      {/* Back to Top Button */}
      <Button
        size="icon"
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 rounded-full shadow-lg hover:shadow-xl z-40"
        aria-label="Back to top"
      >
        <ArrowUp className="w-5 h-5" />
      </Button>
    </footer>
  );
};

export default Footer;

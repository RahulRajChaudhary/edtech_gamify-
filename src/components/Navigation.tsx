import { Button } from "@/components/ui/button";

const Navigation = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border shadow-soft">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="text-3xl">📚</div>
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-fun-cyan bg-clip-text text-transparent">
              LearnPlay
            </div>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-foreground hover:text-primary transition-colors">
              Home
            </a>
            <a href="#subjects" className="text-foreground hover:text-primary transition-colors">
              Subjects
            </a>
            <a href="#progress" className="text-foreground hover:text-primary transition-colors">
              Progress
            </a>
            <a href="#parents" className="text-foreground hover:text-primary transition-colors">
              For Parents
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <Button variant="ghost">
              Sign In
            </Button>
            <Button variant="fun">
              Start Free! 🎯
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-education.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Floating background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-fun-yellow/20 rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-16 h-16 bg-fun-pink/20 rounded-full animate-bounce-soft" />
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-fun-cyan/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-white">
                Learn & Play
                <span className="block bg-gradient-to-r from-fun-yellow to-fun-pink bg-clip-text text-transparent">
                  Together!
                </span>
              </h1>
              <p className="text-xl lg:text-2xl text-white/90 max-w-2xl">
                Make learning an adventure! Join thousands of kids discovering new worlds through fun, interactive lessons from Nursery to 8th Grade.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="lg" className="text-lg px-8 py-6">
                🚀 Start Learning
              </Button>
              <Button variant="outline-white" size="lg" className="text-lg px-8 py-6">
                👨‍👩‍👧‍👦 For Parents
              </Button>
            </div>

            {/* Stats */}
            <div className="flex justify-center lg:justify-start gap-8 pt-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-white">50K+</div>
                <div className="text-white/80">Happy Students</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">1000+</div>
                <div className="text-white/80">Fun Lessons</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">9</div>
                <div className="text-white/80">Grade Levels</div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative animate-pulse-glow rounded-3xl overflow-hidden shadow-glow">
              <img 
                src={heroImage} 
                alt="Children learning with joy" 
                className="w-full h-auto rounded-3xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
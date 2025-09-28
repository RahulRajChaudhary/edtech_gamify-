import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

const subjects = [
  {
    id: "math",
    name: "Mathematics",
    emoji: "🔢",
    progress: 75,
    points: 1250,
    lessons: 24,
    color: "from-primary to-fun-cyan",
    description: "Numbers, shapes, and problem solving"
  },
  {
    id: "english",
    name: "English",
    emoji: "📖",
    progress: 60,
    points: 980,
    lessons: 18,
    color: "from-accent to-fun-yellow",
    description: "Reading, writing, and grammar"
  },
  {
    id: "science",
    name: "Science",
    emoji: "🔬",
    progress: 45,
    points: 720,
    lessons: 15,
    color: "from-secondary to-fun-pink",
    description: "Experiments and discoveries"
  },
  {
    id: "social",
    name: "Social Studies",
    emoji: "🌍",
    progress: 30,
    points: 450,
    lessons: 12,
    color: "from-fun-pink to-fun-cyan",
    description: "History, geography, and culture"
  }
];

const achievements = [
  { name: "Math Master", emoji: "🏆", earned: true },
  { name: "Reading Star", emoji: "⭐", earned: true },
  { name: "Science Explorer", emoji: "🧪", earned: false },
  { name: "Geography Genius", emoji: "🗺️", earned: false },
];

interface SubjectDashboardProps {
  gradeName: string;
}

const SubjectDashboard = ({ gradeName }: SubjectDashboardProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30 py-8">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Welcome back, Superstar! 🌟
          </h1>
          <p className="text-xl text-muted-foreground">
            {gradeName} Learning Dashboard
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          <Card className="p-6 text-center bg-gradient-success border-0 text-white">
            <div className="text-3xl font-bold">2,850</div>
            <div className="text-white/90">Total Points</div>
          </Card>
          <Card className="p-6 text-center bg-gradient-fun border-0 text-white">
            <div className="text-3xl font-bold">69</div>
            <div className="text-white/90">Lessons Done</div>
          </Card>
          <Card className="p-6 text-center bg-gradient-hero border-0 text-white">
            <div className="text-3xl font-bold">15</div>
            <div className="text-white/90">Day Streak</div>
          </Card>
          <Card className="p-6 text-center bg-gradient-card border border-border">
            <div className="text-3xl font-bold text-foreground">⚡</div>
            <div className="text-muted-foreground">Level 7</div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Subjects */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-foreground mb-6">Your Subjects</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {subjects.map((subject) => (
                <Card key={subject.id} className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-card bg-gradient-card border-0 overflow-hidden">
                  <div className={`h-3 bg-gradient-to-r ${subject.color}`} />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl group-hover:animate-bounce-soft">
                          {subject.emoji}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-foreground">
                            {subject.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {subject.description}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-foreground">
                          {subject.points}
                        </div>
                        <div className="text-xs text-muted-foreground">points</div>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="text-foreground font-medium">{subject.progress}%</span>
                      </div>
                      <Progress value={subject.progress} className="h-2" />
                      <div className="text-sm text-muted-foreground">
                        {subject.lessons} lessons completed
                      </div>
                    </div>
                    
                    <Button variant="fun" className="w-full mt-4">
                      Continue Learning! 🚀
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Achievements Sidebar */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Achievements 🏅</h2>
            <div className="space-y-4">
              {achievements.map((achievement) => (
                <Card 
                  key={achievement.name} 
                  className={`p-4 transition-all duration-300 ${
                    achievement.earned 
                      ? 'bg-gradient-success text-white shadow-soft' 
                      : 'bg-muted/50 opacity-60'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">
                      {achievement.emoji}
                    </div>
                    <div className="flex-1">
                      <div className={`font-bold ${achievement.earned ? 'text-white' : 'text-muted-foreground'}`}>
                        {achievement.name}
                      </div>
                      {achievement.earned && (
                        <div className="text-white/90 text-sm">Earned!</div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Next Lesson Card */}
            <Card className="p-6 mt-8 bg-gradient-hero text-white border-0">
              <h3 className="text-xl font-bold mb-3">Next Up! 📅</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Math - Fractions</span>
                  <span>⏱️ 15 min</span>
                </div>
                <Button variant="outline-white" className="w-full">
                  Start Now! ⚡
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubjectDashboard;
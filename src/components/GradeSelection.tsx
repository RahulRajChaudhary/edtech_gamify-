import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const grades = [
  { id: "nursery", name: "Nursery", age: "3-4 years", emoji: "🌱", color: "from-fun-pink to-fun-yellow" },
  { id: "kg1", name: "KG-1", age: "4-5 years", emoji: "🎈", color: "from-fun-yellow to-secondary" },
  { id: "kg2", name: "KG-2", age: "5-6 years", emoji: "🎨", color: "from-secondary to-fun-cyan" },
  { id: "1st", name: "1st Grade", age: "6-7 years", emoji: "📚", color: "from-fun-cyan to-primary" },
  { id: "2nd", name: "2nd Grade", age: "7-8 years", emoji: "✏️", color: "from-primary to-fun-pink" },
  { id: "3rd", name: "3rd Grade", age: "8-9 years", emoji: "🔢", color: "from-fun-pink to-accent" },
  { id: "4th", name: "4th Grade", age: "9-10 years", emoji: "🔬", color: "from-accent to-fun-yellow" },
  { id: "5th", name: "5th Grade", age: "10-11 years", emoji: "🌍", color: "from-fun-yellow to-fun-cyan" },
  { id: "6th", name: "6th Grade", age: "11-12 years", emoji: "📖", color: "from-fun-cyan to-secondary" },
  { id: "7th", name: "7th Grade", age: "12-13 years", emoji: "⚗️", color: "from-secondary to-primary" },
  { id: "8th", name: "8th Grade", age: "13-14 years", emoji: "🎓", color: "from-primary to-accent" },
];

interface GradeSelectionProps {
  onGradeSelect: (gradeId: string) => void;
}

const GradeSelection = ({ onGradeSelect }: GradeSelectionProps) => {
  return (
    <section className="py-20 bg-gradient-to-br from-muted/50 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Choose Your Learning Level
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From tiny tots to tweens - we have the perfect learning adventure for every age group!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {grades.map((grade) => (
            <Card 
              key={grade.id}
              className="group cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-card bg-gradient-card border-0 overflow-hidden"
              onClick={() => onGradeSelect(grade.id)}
            >
              <div className={`h-2 bg-gradient-to-r ${grade.color}`} />
              <div className="p-6 text-center">
                <div className="text-4xl mb-4 group-hover:animate-bounce-soft">
                  {grade.emoji}
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {grade.name}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {grade.age}
                </p>
                <Button variant="fun" className="w-full">
                  Start Adventure! 🎯
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GradeSelection;
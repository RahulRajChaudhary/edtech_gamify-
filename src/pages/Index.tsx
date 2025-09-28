import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import GradeSelection from "@/components/GradeSelection";

const Index = () => {
  const navigate = useNavigate();

  const handleGradeSelect = (gradeId: string) => {
    // In a real app, you'd save the selected grade to state/context/localStorage
    console.log("Selected grade:", gradeId);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <GradeSelection onGradeSelect={handleGradeSelect} />
    </div>
  );
};

export default Index;

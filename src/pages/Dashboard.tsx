import { useState } from "react";
import Navigation from "@/components/Navigation";
import SubjectDashboard from "@/components/SubjectDashboard";

const Dashboard = () => {
  const [selectedGrade] = useState("4th Grade"); // This would come from user selection

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20"> {/* Account for fixed navigation */}
        <SubjectDashboard gradeName={selectedGrade} />
      </div>
    </div>
  );
};

export default Dashboard;
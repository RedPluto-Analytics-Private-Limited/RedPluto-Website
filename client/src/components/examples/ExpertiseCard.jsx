import { ExpertiseCard } from "../ExpertiseCard";
import { Brain } from "lucide-react";

export default function ExpertiseCardExample() {
  return (
    <div className="p-8">
      <ExpertiseCard
        icon={Brain}
        title="Generative AI and ML"
        description="Revolutionizing industries with optimization and automation using AI and ML."
      />
    </div>
  );
}

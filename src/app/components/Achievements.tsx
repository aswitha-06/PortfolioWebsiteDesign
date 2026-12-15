import { Card } from "./ui/card";
import { BriefcaseBusiness, Presentation, Trophy } from "lucide-react";

const achievements = [
  {
    icon: BriefcaseBusiness,
    title: "TCS Prime Placement",
    description: "Selected for the TCS Prime role through campus placement.",
    label: "Career milestone",
  },
  {
    icon: Trophy,
    title: "Smart India Hackathon 2025",
    description: "Team selected among the top 50 teams.",
    label: "National hackathon",
  },
  {
    icon: Presentation,
    title: "Technical Presentations",
    description:
      "Participated in technical paper presentations and technology events at JNTUA.",
    label: "Technical communication",
  },
];

export function Achievements() {
  return (
    <section id="achievements" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="section-kicker mb-3">Milestones</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Achievements & Recognition
          </h2>
          <p className="text-lg text-gray-600">
            Placement, innovation, and technical communication milestones from my
            academic journey.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {achievements.map((achievement) => (
            <Card
              key={achievement.title}
              className="p-6 transition-all hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="p-3 rounded-xl bg-[#EC4899]/10 border border-[#F9A8D4]/20">
                  <achievement.icon className="h-6 w-6 text-[#EC4899]" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#EC4899]">
                  {achievement.label}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {achievement.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {achievement.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

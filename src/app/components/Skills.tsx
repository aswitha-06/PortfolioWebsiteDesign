import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Code2, Globe, Brain, Wrench, Database } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code2,
      skills: ["Java", "C"],
      color: "bg-blue-100",
      iconColor: "text-[#2563EB]",
    },
    {
      title: "Web Development",
      icon: Globe,
      skills: ["HTML", "CSS", "JavaScript", "React.js"],
      color: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      title: "Databases",
      icon: Database,
      skills: ["SQL", "MongoDB", "Firebase"],
      color: "bg-cyan-100",
      iconColor: "text-cyan-700",
    },
    {
      title: "Concepts",
      icon: Brain,
      skills: ["OOP", "Data Structures", "Algorithms", "Problem Solving"],
      color: "bg-purple-100",
      iconColor: "text-purple-600",
    },
    {
      title: "Tools",
      icon: Wrench,
      skills: ["Git", "GitHub", "VS Code"],
      color: "bg-orange-100",
      iconColor: "text-orange-600",
    },
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-[#2563EB] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {skillCategories.map((category, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all hover:-translate-y-1 border-none bg-white shadow-md"
            >
              <div className="space-y-4">
                {/* Icon and Title */}
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-lg ${category.color}`}>
                    <category.icon className={`h-6 w-6 ${category.iconColor}`} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      variant="secondary"
                      className="bg-gray-100 text-gray-700 hover:bg-[#2563EB] hover:text-white transition-colors"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Skills Section */}
        <div className="mt-12">
          <Card className="p-8 border-none bg-white shadow-md">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
              Core Strengths
            </h3>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                "Problem Solving",
                "Data Structures",
                "OOP Principles",
                "Big-O Complexity",
                "Quick Learner",
                "Team Collaboration",
                "Clean Code",
                "Debugging",
              ].map((strength, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 rounded-lg bg-blue-50 hover:bg-blue-100 transition-colors"
                >
                  <div className="w-2 h-2 rounded-full bg-[#2563EB]"></div>
                  <span className="text-sm text-gray-700">{strength}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

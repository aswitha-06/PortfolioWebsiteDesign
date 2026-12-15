import { Card } from "./ui/card";
import { GraduationCap, Award } from "lucide-react";

export function Education() {
  const education = [
    {
      degree: "Bachelor of Technology in Computer Science Engineering",
      institution: "Srinivasa Ramanujan Institute of Technology Anantapur, Andhra Pradesh, India",
      duration: "2023 - 2027",
      grade: "CGPA: 8.85",
      icon: GraduationCap,
      color: "bg-[#EC4899]",
    },
    {
      degree: "Intermediate (Class XII)",
      institution: "Narayana Junior College Anantapur, Andhra Pradesh, India",
      duration: "2021 - 2023",
      grade: "Percentage: 96.1%",
      icon: Award,
      color: "bg-[#EC4899]",
    },
    {
      degree: "SSC (Class X)",
      institution: "Prasad Concept EM High School Anantapur, Andhra Pradesh, India",
      duration: "2021",
      grade: "Percentage: 96.5%",
      icon: Award,
      color: "bg-[#EC4899]",
    },
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-[#2B1933] via-[#1E1025] to-[#2B1933]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Education
          </h2>
          <div className="w-20 h-1 bg-[#EC4899] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Academic excellence and continuous learning journey
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line - Hidden on mobile */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gray-200"></div>

            {/* Education Cards */}
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className={`relative ${
                    index % 2 === 0 ? "md:text-right" : "md:text-left"
                  }`}
                >
                  <div
                    className={`md:w-1/2 ${
                      index % 2 === 0 ? "md:ml-auto md:pl-12" : "md:pr-12"
                    }`}
                  >
                    <Card className="p-6 hover:shadow-xl transition-all hover:-translate-y-1 border-none bg-white shadow-md">
                      <div className="flex items-start gap-4">
                        {/* Icon */}
                        <div className={`p-3 rounded-lg ${edu.color} flex-shrink-0`}>
                          <edu.icon className="h-6 w-6 text-white" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 text-left">
                          <h3 className="text-xl font-bold text-gray-900 mb-1">
                            {edu.degree}
                          </h3>
                          <p className="text-gray-600 mb-2">{edu.institution}</p>
                          <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm">
                            <span className="text-gray-500">{edu.duration}</span>
                            <span className="hidden sm:inline text-gray-400">•</span>
                            <span className="font-semibold text-[#EC4899]">
                              {edu.grade}
                            </span>
                          </div>
                        </div>
                      </div>
                    </Card>
                  </div>

                  {/* Timeline Dot - Hidden on mobile */}
                  <div className="hidden md:block absolute left-1/2 top-8 transform -translate-x-1/2 -translate-y-1/2">
                    <div className={`w-4 h-4 rounded-full ${edu.color} ring-4 ring-white`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Academic Highlights */}
        <div className="mt-12 max-w-4xl mx-auto">
          <Card className="p-8 border-none bg-gradient-to-br from-[#EC4899] to-[#BE185D] text-white shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-center">
              Academic Highlights
            </h3>
            <div className="grid sm:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">8.85</div>
                <div className="text-[#F9A8D4]">Bachelor of Technology CGPA</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">96.1%</div>
                <div className="text-[#F9A8D4]">Intermediate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">96.5%</div>
                <div className="text-[#F9A8D4]">SSC</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

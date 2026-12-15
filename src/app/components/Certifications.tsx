import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Award, CheckCircle, ExternalLink } from "lucide-react";

export function Certifications() {
  const certifications = [
    {
      title: "Full Stack Development (MERN)",
      issuer: "Training Institute / Platform",
      date: "2024",
      description:
        "Comprehensive training in MongoDB, Express.js, React.js, and Node.js",
      skills: ["MongoDB", "Express.js", "React.js", "Node.js", "REST APIs"],
      credentialUrl:
        "https://drive.google.com/file/d/1CacS0EMPP_jFiko44FPyRukBnAWn4Sjy/view?usp=sharing",
    },
    {
      title: "NPTEL – Introduction to Internet of Things",
      issuer: "NPTEL",
      date: "2025",
      description:
        "Foundational understanding of IoT concepts, protocols, and applications",
      skills: ["IoT Fundamentals", "Sensors", "Networking", "Cloud Integration"],
      credentialUrl:
        "https://drive.google.com/file/d/1gOt7gNh4tpcwNNBoECw6WxSXv5wKJPuz/view?usp=sharing",
    },
    {
      title: "Infosys Springboard - Java",
      issuer: "Infosys Springboard",
      date: "2024",
      description:
        "Advanced Java programming concepts and industry best practices",
      skills: ["Java", "OOP", "Collections", "Exception Handling"],
      credentialUrl:
        "https://drive.google.com/file/d/17Y8MhKvWt-bVJK3prD1_pvTxu28S_vW1/view?usp=sharing",
    },
    {
      title: "PIXEL 2K24 – TechStack",
      issuer: "Jawaharlal Nehru Technological University Anantapur (JNTUA)",
      date: "2024",
      description:
        "Participation certificate for presenting an overview of Augmented Reality and Virtual Reality at the TechStack event.",
      skills: ["AR", "VR", "Technical Presentation", "Emerging Technology"],
      credentialUrl:
        "https://drive.google.com/file/d/17Y8MhKvWt-bVJK3prD1_pvTxu28S_vW1/view?usp=sharing",
    },
  ];

  return (
    <section id="certifications" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Certifications
          </h2>
          <div className="w-20 h-1 bg-[#EC4899] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Professional certifications and continuous learning achievements
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all hover:-translate-y-1 border-none bg-white shadow-md"
            >
              <div className="space-y-4">
                {/* Icon and Date */}
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-lg bg-[#EC4899]/10">
                    <Award className="h-6 w-6 text-[#EC4899]" />
                  </div>
                  <Badge variant="secondary" className="bg-[#EC4899]/10 text-[#F9A8D4]">
                    {cert.date}
                  </Badge>
                </div>

                {/* Title and Issuer */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{cert.issuer}</p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                {/* Skills */}
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="h-4 w-4 text-[#EC4899]" />
                    <span className="text-sm font-semibold text-gray-700">
                      Skills Gained:
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, skillIndex) => (
                      <Badge
                        key={skillIndex}
                        variant="outline"
                        className="text-xs border-[#49334F] text-gray-700"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#EC4899] transition-colors hover:text-[#F9A8D4] hover:underline"
                  aria-label={`View ${cert.title} certificate`}
                >
                  View Certificate
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Learning Section */}
        <div className="mt-12">
          <Card className="p-8 border-none bg-gradient-to-br from-[#2B1933] to-[#1E1025] shadow-md">
            <div className="text-center space-y-4">
              <h3 className="text-xl font-bold text-gray-900">
                Continuous Learning & Development
              </h3>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Committed to staying updated with the latest technologies and 
                industry trends through continuous learning and professional development.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-4">
                {["Problem Solving", "Web Development", "Data Structures", "Algorithms", "Full Stack"].map(
                  (topic, index) => (
                    <Badge
                      key={index}
                      className="bg-[#EC4899] text-white hover:bg-[#DB2777]"
                    >
                      {topic}
                    </Badge>
                  )
                )}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

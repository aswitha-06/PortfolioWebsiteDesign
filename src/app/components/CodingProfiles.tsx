import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Github, Code2, Terminal, Linkedin, ExternalLink } from "lucide-react";

export function CodingProfiles() {
  const profiles = [
    {
      name: "GitHub",
      username: "aswitha-06",
      description: "Open source projects and code repositories",
      icon: Github,
      color: "bg-gray-900",
      hoverColor: "hover:bg-gray-800",
      stats: "Projects & Contributions",
      url: "https://github.com/aswitha-06",
    },
    {
      name: "LeetCode",
      username: "aswitha_25",
      description: "Data structures and algorithm problems",
      icon: Code2,
      color: "bg-orange-600",
      hoverColor: "hover:bg-orange-700",
      stats: "Problem Solving",
      url: "https://leetcode.com/aswitha_25",
    },
    {
      name: "LinkedIn",
      username: "www.linkedin.com/in/aswitha-masineni",
      description: "Professional networking and achievements",
      icon: Linkedin,
      color: "bg-blue-700",
      hoverColor: "hover:bg-blue-800",
      stats: "Professional Network",
      url: "https://www.linkedin.com/in/aswitha-masineni",
    },
  ];

  return (
    <section id="coding-profiles" className="py-20 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Coding Profiles
          </h2>
          <div className="w-20 h-1 bg-[#2563EB] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Connect with me on various coding platforms and professional networks
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((profile, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 border-none bg-white shadow-md"
            >
              <div className="p-6 space-y-4">
                {/* Icon */}
                <div className={`p-4 rounded-lg ${profile.color} w-fit`}>
                  <profile.icon className="h-8 w-8 text-white" />
                </div>

                {/* Profile Info */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">
                    {profile.name}
                  </h3>
                  <p className="text-sm text-[#2563EB] font-medium mb-2">
                    {profile.username}
                  </p>
                  <p className="text-sm text-gray-600 mb-3">
                    {profile.description}
                  </p>
                  <div className="text-xs text-gray-500 bg-gray-50 px-3 py-2 rounded-md">
                    {profile.stats}
                  </div>
                </div>

                {/* Visit Button */}
                <Button
                  className={`w-full ${profile.color} text-white ${profile.hoverColor}`}
                  asChild
                >
                  <a
                    href={profile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Profile
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12">
          <Card className="p-8 border-none bg-gradient-to-r from-[#2563EB] to-blue-700 text-white shadow-xl">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold">Let's Connect!</h3>
              <p className="max-w-2xl mx-auto text-blue-100">
                I'm always open to discussing new opportunities, collaborations, 
                and interesting projects. Feel free to reach out on any of these platforms!
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-4">
                <Button
                  variant="secondary"
                  className="bg-white text-[#2563EB] hover:bg-gray-100"
                  asChild
                >
                  <a href="https://github.com/aswitha-06" target="_blank" rel="noopener noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    Follow on GitHub
                  </a>
                </Button>
                <Button
                  variant="secondary"
                  className="bg-white text-[#2563EB] hover:bg-gray-100"
                  asChild
                >
                  <a
                    href="https://www.linkedin.com/in/aswitha-masineni"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin className="mr-2 h-4 w-4" />
                    Connect on LinkedIn
                  </a>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

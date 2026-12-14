import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Github,
  ExternalLink,
  ShoppingCart,
  Briefcase,
  BrainCircuit,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import aiStudyAssistantImage from "../../assets/ai-study-assistant.jpg";

export function Projects() {
  const projects = [
    {
      title: "GreenCart – Online Grocery Application",
      description:
        "A comprehensive full-stack grocery e-commerce platform with responsive design, user authentication, shopping cart, order management, and admin panel. Features role-based authentication and performance optimization for seamless user experience.",
      features: [
        "Responsive full-stack design",
        "Login & authentication system",
        "Product catalog & cart management",
        "Checkout & order tracking",
        "Admin panel with dashboard",
        "Role-based access control",
        "MongoDB database integration",
        "Performance optimized",
      ],
      tech: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
      image:
        "https://images.unsplash.com/photo-1760531932589-2e2780a854a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBncm9jZXJ5JTIwc2hvcHBpbmclMjBvbmxpbmUlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzgwMzMyNTQyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      icon: ShoppingCart,
      color: "text-green-600",
      bgColor: "bg-green-100",
      liveUrl: "https://greencart-l9zt-gamma.vercel.app/",
      codeUrl: "https://github.com/aswitha-06/greencart",
    },
    {
      title: "PlaceArchive – Placement Management System",
      description:
        "A comprehensive placement communication system designed to streamline placement activities. Features distinct modules for admin, alumni, and students with role-based authentication, company updates, job postings, and interview experience sharing.",
      features: [
        "Multi-role authentication system",
        "Admin dashboard & management",
        "Alumni network integration",
        "Student profile management",
        "Company & job updates",
        "Interview experience sharing",
        "Real-time notifications",
        "MongoDB database backend",
      ],
      tech: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
      image:
        "https://images.unsplash.com/photo-1707904633074-20fb8f8f865a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwbGFjZW1lbnQlMjBtYW5hZ2VtZW50JTIwc3lzdGVtfGVufDF8fHx8MTc4MDMzMjU0Mnww&ixlib=rb-4.1.0&q=80&w=1080",
      icon: Briefcase,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
      liveUrl: "https://place-archive-mini-project.vercel.app",
      codeUrl: "https://github.com/aswitha-06/PlaceArchive_MiniProject",
    },
    {
      title: "AI Study Assistant",
      description:
        "An AI-powered learning companion that turns student prompts into personalized study plans, concise summaries, clear explanations, and practical learning support through an intuitive web experience.",
      features: [
        "Personalized study plan generation",
        "AI-powered topic summaries",
        "Clear concept explanations",
        "Interactive learning assistance",
        "Flask request processing",
        "AI/LLM API integration",
        "Responsive student-friendly interface",
        "Relevant, on-demand study content",
      ],
      tech: ["Python", "Flask", "HTML", "CSS", "JavaScript", "AI/LLM API"],
      image: aiStudyAssistantImage,
      icon: BrainCircuit,
      color: "text-violet-600",
      bgColor: "bg-violet-100",
      liveUrl: "https://ai-smart-study-assistant-iy99.onrender.com",
      codeUrl: "https://github.com/aswitha-06/AI-Study-Assistant",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-[#2563EB] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Real-world applications showcasing full-stack development and problem-solving skills
          </p>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden hover:shadow-2xl transition-all border-none bg-white shadow-lg"
            >
              <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}>
                {/* Image */}
                <div className={`relative h-64 lg:h-auto ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className={`absolute top-4 left-4 p-3 rounded-full ${project.bgColor}`}>
                    <project.icon className={`h-6 w-6 ${project.color}`} />
                  </div>
                </div>

                {/* Content */}
                <div className={`p-8 ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Key Features:
                    </h4>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {project.features.map((feature, featureIndex) => (
                        <div
                          key={featureIndex}
                          className="flex items-start gap-2 text-sm text-gray-600"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-1.5 flex-shrink-0"></div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Tech Stack:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <Badge
                          key={techIndex}
                          variant="secondary"
                          className="bg-blue-50 text-[#2563EB] border border-blue-200"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="flex flex-wrap gap-3">
                    {project.codeUrl && (
                      <Button
                        variant="outline"
                        className="border-[#2563EB] text-[#2563EB] hover:bg-blue-50"
                        asChild
                      >
                        <a href={project.codeUrl} target="_blank" rel="noopener noreferrer">
                          <Github className="mr-2 h-4 w-4" />
                          View Code
                        </a>
                      </Button>
                    )}
                    {project.liveUrl && (
                      <Button
                        className="bg-[#2563EB] hover:bg-blue-700"
                        asChild
                      >
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

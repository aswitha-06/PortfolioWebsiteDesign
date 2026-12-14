import { Github, Linkedin, Download, FolderGit2, Mail } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import profilePhoto from "../../assets/aswitha-profile.png";

const resumeDownloadUrl =
  "https://drive.google.com/uc?export=download&id=1yN9fVxc54atDftv5rr1Afzscc_A3Hxrt";

export function Hero() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <p className="text-[#2563EB] font-medium">Hello, I'm</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">
                Masineni Aswitha
              </h1>
              <h2 className="text-xl sm:text-2xl lg:text-3xl text-gray-700 mt-2">
                Computer Science Engineering Student
              </h2>
              <p className="text-lg text-gray-600">
                Java Developer | Web Development Enthusiast
              </p>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">
              Passionate B.Tech CSE student with expertise in Java, Data Structures, 
              and full-stack web development. Building scalable applications and solving 
              complex problems with clean, efficient code.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button 
                className="bg-[#2563EB] hover:bg-blue-700"
                onClick={() => scrollToSection("#projects")}
              >
                <FolderGit2 className="mr-2 h-4 w-4" />
                View Projects
              </Button>
              <Button
                variant="outline"
                className="border-[#2563EB] text-[#2563EB] hover:bg-blue-50"
                asChild
              >
                <a href={resumeDownloadUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
              <Button 
                variant="outline"
                onClick={() => scrollToSection("#contact")}
              >
                <Mail className="mr-2 h-4 w-4" />
                Contact Me
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-4">
              <a
                href="https://github.com/aswitha-06"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-100 hover:bg-[#2563EB] hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/aswitha-masineni"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-100 hover:bg-[#2563EB] hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-br from-[#2563EB] to-blue-300 rounded-full blur-3xl opacity-20"></div>
              <ImageWithFallback
                src={profilePhoto}
                alt="Masineni Aswitha - Software Developer"
                className="relative aspect-[4/5] w-full rounded-2xl object-cover object-top shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

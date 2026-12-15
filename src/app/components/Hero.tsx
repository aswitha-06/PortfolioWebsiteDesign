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
    <section id="home" className="min-h-screen flex items-center pt-16">
      <div className="blue-grid absolute inset-0 pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-sm font-medium text-blue-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                Open to software development opportunities
              </div>
              <p className="text-blue-400 font-semibold pt-3">Hello, I'm</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900">
                Masineni Aswitha
              </h1>
              <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-700 mt-2">
                Software Developer | Java | Full Stack Development
              </h2>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed max-w-2xl">
              I'm a Computer Science Engineering student with a passion for building
              practical applications and solving real-world problems. I enjoy working
              with Java, web technologies, and databases while continuously exploring
              new technologies.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button 
                className="bg-[#2563EB] hover:bg-blue-500 shadow-lg shadow-blue-950/30"
                onClick={() => scrollToSection("#projects")}
              >
                <FolderGit2 className="mr-2 h-4 w-4" />
                View Projects
              </Button>
              <Button
                variant="outline"
                className="border-blue-400/40 text-blue-300 hover:bg-blue-500/10 hover:text-white"
                asChild
              >
                <a href={resumeDownloadUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" />
                  Download Resume
                </a>
              </Button>
              <Button 
                variant="ghost"
                onClick={() => scrollToSection("#contact")}
                className="text-slate-300 hover:bg-white/5 hover:text-white"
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
                className="p-3 rounded-full border border-white/10 bg-white/5 text-slate-300 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-300 transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/aswitha-masineni"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full border border-white/10 bg-white/5 text-slate-300 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-blue-300 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[21rem] lg:max-w-[24.5rem]">
              <div className="absolute -inset-8 bg-blue-500/20 rounded-full blur-3xl"></div>
              <div className="absolute -inset-3 rounded-3xl border border-blue-400/20"></div>
              <ImageWithFallback
                src={profilePhoto}
                alt="Masineni Aswitha - Software Developer"
                className="relative aspect-[4/5] w-full rounded-2xl object-cover object-top shadow-2xl shadow-black/40"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

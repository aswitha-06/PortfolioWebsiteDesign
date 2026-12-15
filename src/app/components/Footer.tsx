import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1E1025] text-white py-10 border-t border-[#49334F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* About Column */}
          <div>
            <h3 className="text-xl font-bold mb-4">Masineni Aswitha</h3>
            <p className="text-gray-400 leading-relaxed">
              Software Developer | Java | Full Stack Development
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { name: "Home", href: "#home" },
                { name: "About", href: "#about" },
                { name: "Skills", href: "#skills" },
                { name: "Projects", href: "#projects" },
                { name: "Education", href: "#education" },
                { name: "Contact", href: "#contact" },
              ].map((link) => (
                <button
                  key={link.name}
                  onClick={() => {
                    const element = document.querySelector(link.href);
                    if (element) {
                      element.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="text-gray-400 hover:text-white transition-colors text-left text-sm"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Connect Column */}
          <div>
            <h3 className="text-xl font-bold mb-4">Connect</h3>
            <div className="flex gap-4">
              <a
                href="https://github.com/aswitha-06"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#2B1933] rounded-lg hover:bg-[#EC4899] transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/aswitha-masineni"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-[#2B1933] rounded-lg hover:bg-[#EC4899] transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:aswithamasineni25@gmail.com"
                className="p-3 bg-[#2B1933] rounded-lg hover:bg-[#EC4899] transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
            <button
              onClick={scrollToTop}
              className="mt-4 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <ArrowUp className="h-4 w-4" />
                Back to top
              </span>
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2026 Masineni Aswitha. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm">Built for opportunities and meaningful work.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

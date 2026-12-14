import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Download, FileText, Eye } from "lucide-react";

const resumeViewUrl =
  "https://drive.google.com/file/d/1yN9fVxc54atDftv5rr1Afzscc_A3Hxrt/view?usp=drive_link";
const resumeDownloadUrl =
  "https://drive.google.com/uc?export=download&id=1yN9fVxc54atDftv5rr1Afzscc_A3Hxrt";

export function Resume() {
  return (
    <section id="resume" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Resume
          </h2>
          <div className="w-20 h-1 bg-[#2563EB] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Download my resume to learn more about my experience and skills
          </p>
        </div>

        {/* Resume Card */}
        <div className="max-w-4xl mx-auto">
          <Card className="overflow-hidden border-none shadow-xl">
            <div className="bg-gradient-to-r from-[#2563EB] to-blue-700 p-8 text-white">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-4 bg-white/20 rounded-lg">
                  <FileText className="h-8 w-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">Masineni Aswitha</h3>
                  <p className="text-blue-100">
                    B.Tech Computer Science Engineering Student
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 bg-white">
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Resume Highlights */}
                <div className="space-y-4">
                  <h4 className="font-bold text-gray-900 mb-4">
                    Resume Highlights
                  </h4>
                  <div className="space-y-3">
                    {[
                      "Academic Excellence (CGPA: 8.85)",
                      "Full Stack Development Skills",
                      "Java & DSA Expertise",
                      "Real-world Project Experience",
                      "Professional Certifications",
                      "Strong Problem-Solving Skills",
                    ].map((highlight, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-[#2563EB] flex-shrink-0"></div>
                        <span className="text-gray-700">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Resume Info */}
                <div className="space-y-4">
                  <h4 className="font-bold text-gray-900 mb-4">What's Inside</h4>
                  <div className="space-y-3 text-gray-700">
                    <p>
                      My resume includes comprehensive details about my education,
                      technical skills, projects, certifications, and achievements.
                    </p>
                    <p>
                      It's formatted in a professional, ATS-friendly manner to
                      help recruiters quickly identify key qualifications.
                    </p>
                    <div className="bg-blue-50 p-4 rounded-lg mt-4">
                      <p className="text-sm text-[#2563EB] font-medium flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Format: PDF
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        Last Updated: June 2026
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                <Button
                  className="flex-1 bg-[#2563EB] hover:bg-blue-700 h-12"
                  size="lg"
                  asChild
                >
                  <a href={resumeDownloadUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-5 w-5" />
                    Download Resume
                  </a>
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-[#2563EB] text-[#2563EB] hover:bg-blue-50 h-12"
                  size="lg"
                  asChild
                >
                  <a href={resumeViewUrl} target="_blank" rel="noopener noreferrer">
                    <Eye className="mr-2 h-5 w-5" />
                    Preview Online
                  </a>
                </Button>
              </div>
            </div>
          </Card>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              For any questions or additional information, please{" "}
              <button
                onClick={() => {
                  const element = document.querySelector("#contact");
                  if (element) {
                    element.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className="text-[#2563EB] hover:underline font-medium"
              >
                contact me
              </button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

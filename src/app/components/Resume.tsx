import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Download, Eye } from "lucide-react";

const resumeViewUrl =
  "https://drive.google.com/file/d/1yN9fVxc54atDftv5rr1Afzscc_A3Hxrt/view?usp=drive_link";
const resumeDownloadUrl =
  "https://drive.google.com/uc?export=download&id=1yN9fVxc54atDftv5rr1Afzscc_A3Hxrt";

export function Resume() {
  return (
    <section id="resume" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Resume
          </h2>
          <div className="w-20 h-1 bg-[#EC4899] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore my education, technical skills, projects, certifications, and
            achievements.
          </p>
        </div>

        <Card className="max-w-2xl mx-auto p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              className="flex-1 bg-[#EC4899] hover:bg-[#DB2777] h-12 shadow-lg shadow-[#1E1025]/20"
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
              className="flex-1 border-[#F9A8D4]/40 text-[#F9A8D4] hover:bg-[#EC4899]/10 hover:text-white h-12"
              size="lg"
              asChild
            >
              <a href={resumeViewUrl} target="_blank" rel="noopener noreferrer">
                <Eye className="mr-2 h-5 w-5" />
                Preview Resume
              </a>
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}

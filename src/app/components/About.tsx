import { Card } from "./ui/card";
import { Code2, Database, GraduationCap, Sparkles } from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "CSE Student",
    description: "Srinivasa Ramanujan Institute of Technology",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Java, web, and full-stack applications",
  },
  {
    icon: Database,
    title: "Data",
    description: "SQL, MongoDB, Firebase, and Firestore",
  },
  {
    icon: Sparkles,
    title: "Exploring",
    description: "Artificial Intelligence and Machine Learning",
  },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-start">
          <div>
            <p className="section-kicker mb-3">Introduction</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-7">
              About Me
            </h2>
            <div className="space-y-5 text-gray-600 leading-relaxed">
              <p>
                I am a Computer Science and Engineering student at Srinivasa
                Ramanujan Institute of Technology, with a strong interest in
                software development and problem-solving.
              </p>
              <p>
                I enjoy building practical applications and exploring technologies
                that help solve real-world problems. I have hands-on experience
                with Java, web development, databases, and full-stack application
                development through academic and personal projects.
              </p>
              <p>
                I am focused on strengthening my programming skills, understanding
                software development concepts, and exploring emerging technologies,
                including Artificial Intelligence and Machine Learning.
              </p>
              <p>
                I believe in continuous learning, taking on new challenges, and
                turning ideas into meaningful solutions. My goal is to grow as a
                software developer and contribute to useful, reliable applications.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {highlights.map((item) => (
              <Card key={item.title} className="p-5 transition-all hover:-translate-y-1">
                <div className="p-2.5 rounded-lg bg-blue-500/10 border border-blue-400/20 w-fit mb-5">
                  <item.icon className="h-5 w-5 text-blue-400" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

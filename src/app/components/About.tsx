import { Card } from "./ui/card";
import { Award, Code, Database, Lightbulb } from "lucide-react";

export function About() {
  const highlights = [
    {
      icon: Code,
      title: "Java & DSA",
      description: "Strong foundation in Java programming and data structures",
    },
    {
      icon: Database,
      title: "Full Stack",
      description: "Experience with React.js, Node.js, and MongoDB",
    },
    {
      icon: Lightbulb,
      title: "Problem Solving",
      description: "Passionate about solving complex algorithmic challenges",
    },
    {
      icon: Award,
      title: "8.85 CGPA",
      description: "Consistent academic excellence throughout B.Tech",
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-[#2563EB] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            B.Tech Computer Science Engineering Student with a strong passion for 
            software development and problem-solving
          </p>
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Description Card */}
          <Card className="p-8 shadow-lg border-none bg-gradient-to-br from-blue-50 to-white">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Passionate Developer & Learner
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                I am a B.Tech Computer Science Engineering student with a deep passion 
                for software development and building scalable web applications. My 
                journey in computer science has equipped me with strong fundamentals 
                in programming, data structures, and algorithms.
              </p>
              <p>
                With hands-on experience in Java, React.js, and the MERN stack, I 
                enjoy creating full-stack applications that solve real-world problems. 
                My projects reflect my commitment to writing clean, efficient code and 
                implementing best practices in software engineering.
              </p>
              <p>
                I'm particularly interested in roles that challenge me to apply my 
                knowledge of Object-Oriented Programming, Data Structures, and 
                Algorithms while working on innovative solutions. I'm always eager 
                to learn new technologies and contribute to impactful projects.
              </p>
            </div>
          </Card>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-shadow border-none bg-white shadow-md"
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="p-4 rounded-full bg-blue-100">
                    <item.icon className="h-6 w-6 text-[#2563EB]" />
                  </div>
                  <h4 className="font-bold text-gray-900">{item.title}</h4>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

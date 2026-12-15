import { Card } from "./ui/card";
import { BookOpen, ChefHat, Music, Activity } from "lucide-react";

export function Hobbies() {
  const hobbies = [
    {
      name: "Reading Stories",
      icon: BookOpen,
      description: "Exploring different genres and narratives",
      color: "bg-[#EC4899]/10",
      iconColor: "text-[#EC4899]",
    },
    {
      name: "Cooking",
      icon: ChefHat,
      description: "Experimenting with recipes and flavors",
      color: "bg-[#EC4899]/10",
      iconColor: "text-[#EC4899]",
    },
    {
      name: "Playing Badminton",
      icon: Activity,
      description: "Staying active and competitive",
      color: "bg-[#EC4899]/10",
      iconColor: "text-[#EC4899]",
    },
    {
      name: "Listening Music",
      icon: Music,
      description: "Enjoying various music genres",
      color: "bg-[#EC4899]/10",
      iconColor: "text-[#EC4899]",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Hobbies & Interests
          </h2>
          <div className="w-20 h-1 bg-[#EC4899] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Beyond coding, I enjoy various activities that keep me balanced and creative
          </p>
        </div>

        {/* Hobbies Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hobbies.map((hobby, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-xl transition-all hover:-translate-y-1 border-none bg-white shadow-md text-center"
            >
              <div className="flex flex-col items-center space-y-4">
                <div className={`p-4 rounded-full ${hobby.color}`}>
                  <hobby.icon className={`h-8 w-8 ${hobby.iconColor}`} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">{hobby.name}</h3>
                  <p className="text-sm text-gray-600">{hobby.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

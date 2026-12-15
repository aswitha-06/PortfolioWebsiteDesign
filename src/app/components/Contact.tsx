import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";

export function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "aswithamasineni25@gmail.com",
      href: "mailto:aswithamasineni25@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 7893415292",
      href: "tel:+917893415292",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Anantapur, Andhra Pradesh",
      href: null,
    },
    {
      icon: Github,
      label: "GitHub",
      value: "aswitha-06",
      href: "https://github.com/aswitha-06",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "www.linkedin.com/in/aswitha-masineni",
      href: "https://www.linkedin.com/in/aswitha-masineni",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget as HTMLFormElement);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const subject = String(form.get("subject") ?? "Portfolio enquiry");
    const message = String(form.get("message") ?? "");
    const body = `Hello Aswitha,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`;

    window.location.href = `mailto:aswithamasineni25@gmail.com?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-[#2B1933] via-[#1E1025] to-[#2B1933]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Get In Touch
          </h2>
          <div className="w-20 h-1 bg-[#EC4899] mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            I'm currently looking for software development opportunities. 
            Let's connect and discuss how I can contribute to your team!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Contact Information
              </h3>
              <p className="text-gray-600 mb-8">
                Feel free to reach out through any of these channels. 
                I'm always open to discussing new projects, opportunities, 
                or partnerships.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <Card
                  key={index}
                  className="p-4 hover:shadow-lg transition-all border-none bg-white shadow-md"
                >
                  {info.href ? (
                    <a
                      href={info.href}
                      target={info.href.startsWith("http") ? "_blank" : undefined}
                      rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="flex items-center gap-4 group"
                    >
                      <div className="p-3 rounded-lg bg-[#EC4899]/10 group-hover:bg-[#EC4899] transition-colors">
                        <info.icon className="h-5 w-5 text-[#EC4899] group-hover:text-white transition-colors" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">{info.label}</p>
                        <p className="font-medium text-gray-900 group-hover:text-[#EC4899] transition-colors">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-lg bg-[#EC4899]/10">
                        <info.icon className="h-5 w-5 text-[#EC4899]" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">{info.label}</p>
                        <p className="font-medium text-gray-900">{info.value}</p>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>

            {/* Availability */}
            <Card className="p-6 border-none bg-gradient-to-br from-[#EC4899] to-[#BE185D] text-white shadow-lg">
              <h4 className="font-bold text-lg mb-2">Availability</h4>
              <p className="text-[#F9A8D4]">
                Open to full-time opportunities, internships, and freelance projects. 
                Available to start immediately.
              </p>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="p-8 border-none bg-white shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Send a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Enter your name"
                  required
                  className="border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="your.email@example.com"
                  required
                  className="border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  name="subject"
                  placeholder="What is this regarding?"
                  required
                  className="border-gray-300"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project or opportunity..."
                  rows={6}
                  required
                  className="border-gray-300 resize-none"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[#EC4899] hover:bg-[#DB2777] h-12"
                size="lg"
              >
                <Send className="mr-2 h-5 w-5" />
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}

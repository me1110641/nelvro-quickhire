import { Code, Database, Smartphone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const Technologies = () => {
  const techStacks = [
    {
      category: "Frontend Development",
      icon: Code,
      technologies: ["React", "Angular"],
      description: "Build modern, responsive web applications with the latest frontend frameworks.",
    },
    {
      category: "Backend Development",
      icon: Database,
      technologies: ["Java", "Python", "Node.js"],
      description: "Scalable server-side solutions with robust backend technologies.",
    },
    {
      category: "Mobile Development",
      icon: Smartphone,
      technologies: ["Android", "iOS", "React Native", "Flutter"],
      description: "Native and cross-platform mobile applications for all devices.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24 pb-16">
        {/* Hero Section */}
        <section className="bg-gradient-subtle py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Technologies We <span className="bg-gradient-hero bg-clip-text text-transparent">Master</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Access our network of 1000+ developers skilled in modern technologies. 
              Whatever your tech stack, we have the right talent ready to join your team.
            </p>
          </div>
        </section>

        {/* Technology Stacks */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {techStacks.map((stack, index) => (
              <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-medium">
                <CardContent className="p-8">
                  <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-gradient-hero rounded-xl flex items-center justify-center">
                      <stack.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-center mb-4">{stack.category}</h3>
                  <p className="text-muted-foreground text-center mb-6">{stack.description}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {stack.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-4 py-2 bg-secondary text-secondary-foreground rounded-lg text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Detailed Tech List */}
        <section className="bg-gradient-subtle py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">
              Complete Technology Coverage
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {["React", "Angular", "Java", "Python", "Node.js", "Android", "iOS", "React Native", "Flutter"].map((tech, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-lg border border-border hover:border-primary transition-all duration-300 shadow-soft hover:shadow-medium"
                >
                  <h4 className="text-lg font-semibold mb-2">{tech}</h4>
                  <p className="text-sm text-muted-foreground">
                    Expert developers with proven experience and certifications
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Technologies;

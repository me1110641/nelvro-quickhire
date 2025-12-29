import { Code, Database, Smartphone, Brain, Cloud, TestTube } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const Technologies = () => {
  const techStacks = [
    {
      category: "Frontend Development",
      icon: Code,
      technologies: ["React", "Angular", "Vue.js", "Next.js"],
      description: "Build modern, responsive web applications with the latest frontend frameworks.",
    },
    {
      category: "Backend Development",
      icon: Database,
      technologies: ["Java", "Python", "Node.js", ".NET", "Go"],
      description: "Scalable server-side solutions with robust backend technologies.",
    },
    {
      category: "Mobile Development",
      icon: Smartphone,
      technologies: ["Android", "iOS", "React Native", "Flutter"],
      description: "Native and cross-platform mobile applications for all devices.",
    },
    {
      category: "AI & Machine Learning",
      icon: Brain,
      technologies: ["OpenAI", "LangChain", "TensorFlow", "PyTorch", "Hugging Face"],
      description: "Custom AI models, LLMs, computer vision, and NLP solutions.",
    },
    {
      category: "Cloud & DevOps",
      icon: Cloud,
      technologies: ["AWS", "Azure", "GCP", "Kubernetes", "Docker", "Terraform"],
      description: "Cloud infrastructure, CI/CD pipelines, and scalable deployments.",
    },
    {
      category: "Quality Assurance",
      icon: TestTube,
      technologies: ["Selenium", "Cypress", "Appium", "JMeter", "Playwright"],
      description: "Manual testing, automation frameworks, and performance testing.",
    },
  ];

  const allTechnologies = [
    { name: "React", category: "Frontend" },
    { name: "Angular", category: "Frontend" },
    { name: "Vue.js", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "Java", category: "Backend" },
    { name: "Python", category: "Backend" },
    { name: "Node.js", category: "Backend" },
    { name: ".NET", category: "Backend" },
    { name: "Go", category: "Backend" },
    { name: "Android", category: "Mobile" },
    { name: "iOS", category: "Mobile" },
    { name: "React Native", category: "Mobile" },
    { name: "Flutter", category: "Mobile" },
    { name: "OpenAI", category: "AI/ML" },
    { name: "LangChain", category: "AI/ML" },
    { name: "TensorFlow", category: "AI/ML" },
    { name: "PyTorch", category: "AI/ML" },
    { name: "Hugging Face", category: "AI/ML" },
    { name: "AWS", category: "Cloud" },
    { name: "Azure", category: "Cloud" },
    { name: "GCP", category: "Cloud" },
    { name: "Kubernetes", category: "Cloud" },
    { name: "Docker", category: "Cloud" },
    { name: "Terraform", category: "Cloud" },
    { name: "Selenium", category: "QA" },
    { name: "Cypress", category: "QA" },
    { name: "Appium", category: "QA" },
    { name: "JMeter", category: "QA" },
    { name: "Playwright", category: "QA" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-20 pb-16">
        {/* Hero Section */}
        <section className="bg-gradient-subtle py-24 md:py-32">
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight max-w-4xl mx-auto">
              Technologies We <span className="bg-gradient-hero bg-clip-text text-transparent">Master</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Deep expertise across the modern technology stack with AI at our core. 
              Whatever your tech needs, we have the right talent and solutions ready.
            </p>
          </div>
        </section>

        {/* Technology Stacks */}
        <section className="container mx-auto px-6 lg:px-8 py-24 md:py-32">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {techStacks.map((stack, index) => (
              <Card key={index} className="border hover:border-primary/50 transition-all duration-300 hover:shadow-medium bg-white">
                <CardContent className="p-10">
                  <div className="flex justify-center mb-8">
                    <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center">
                      <stack.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-semibold text-center mb-5">{stack.category}</h3>
                  <p className="text-muted-foreground text-center mb-8 leading-relaxed">{stack.description}</p>
                  <div className="flex flex-wrap gap-3 justify-center">
                    {stack.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-5 py-2.5 bg-secondary text-secondary-foreground rounded-xl text-sm font-medium"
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
        <section className="bg-gradient-subtle py-24 md:py-32">
          <div className="container mx-auto px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 tracking-tight">
              Complete Technology Coverage
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {allTechnologies.map((tech, index) => (
                <div
                  key={index}
                  className="bg-white p-8 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 shadow-soft hover:shadow-medium"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-semibold">{tech.name}</h4>
                    <span className="text-xs font-medium px-3 py-1 bg-secondary text-secondary-foreground rounded-full">
                      {tech.category}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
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
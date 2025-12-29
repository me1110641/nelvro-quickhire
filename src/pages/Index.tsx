import { ArrowRight, Brain, Code, Users, Shield, Rocket, CheckCircle, Cpu, TestTube, Cog, Crown } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/hero-tech.jpg";

const Index = () => {
  const services = [
    {
      icon: Users,
      title: "Contract Developers",
      description: "Pre-screened developers who integrate seamlessly with your team. Hire in 3 days with our staff augmentation service.",
      link: "/hire-on-contract",
    },
    {
      icon: Brain,
      title: "Custom AI Development",
      description: "Build intelligent solutions with our AI-native expertise. From machine learning models to generative AI applications.",
      link: "/contact",
    },
    {
      icon: Code,
      title: "Custom Software Development",
      description: "End-to-end product development from ideation to deployment. Web, mobile, and enterprise applications built to scale.",
      link: "/contact",
    },
    {
      icon: TestTube,
      title: "QA Services",
      description: "Comprehensive manual and automation testing. Ensure quality with our on-demand QA specialists.",
      link: "/contact",
    },
  ];

  const capabilities = [
    { icon: Cpu, title: "AI & Machine Learning", description: "Custom AI models, LLMs, computer vision, and NLP solutions" },
    { icon: Code, title: "Full-Stack Development", description: "React, Angular, Node.js, Python, Java, .NET, and more" },
    { icon: Cog, title: "Cloud & DevOps", description: "AWS, Azure, GCP, Kubernetes, CI/CD pipelines" },
    { icon: TestTube, title: "Quality Assurance", description: "Manual testing, automation frameworks, performance testing" },
  ];

  const stats = [
    { value: "100+", label: "Projects Delivered" },
    { value: "50+", label: "Happy Clients" },
    { value: "1000+", label: "Developers Network" },
    { value: "10+", label: "Years Experience" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-subtle"></div>
          <div className="container mx-auto px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
              <div className="space-y-10">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
                  <Brain className="w-4 h-4" />
                  AI-Native Technology Partner
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                  Transform Ideas into{" "}
                  <span className="bg-gradient-hero bg-clip-text text-transparent">Intelligent Solutions</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                  Full-service IT partner delivering custom software, AI solutions, contract developers, and QA services. We build technology that drives business growth.
                </p>
                <div className="flex flex-col sm:flex-row gap-5 pt-2">
                  <Link to="/contact">
                    <Button variant="accent" size="xl" className="text-lg px-8 py-6 h-auto">
                      Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link to="/hire-on-contract">
                    <Button variant="outline" size="xl" className="text-lg px-8 py-6 h-auto">
                      Hire Developers
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative lg:pl-8">
                <div className="absolute inset-0 bg-gradient-hero opacity-10 rounded-3xl blur-3xl"></div>
                <img
                  src={heroImage}
                  alt="Technology team building innovative solutions"
                  className="relative rounded-3xl shadow-strong w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">{stat.value}</div>
                  <div className="text-primary-foreground/80 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 md:py-32 bg-white">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Our <span className="bg-gradient-hero bg-clip-text text-transparent">Services</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                End-to-end technology solutions tailored to your business needs.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {services.map((service, index) => (
                <Card key={index} className="border hover:border-primary/50 transition-all duration-300 hover:shadow-medium bg-gradient-subtle group">
                  <CardContent className="p-10">
                    <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <service.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-4">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section className="py-24 md:py-32 bg-gradient-subtle">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Technology <span className="bg-gradient-hero bg-clip-text text-transparent">Capabilities</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Deep expertise across the modern technology stack with AI at our core.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {capabilities.map((cap, index) => (
                <Card key={index} className="border hover:border-primary/50 transition-all duration-300 hover:shadow-medium bg-white">
                  <CardContent className="p-8 text-center">
                    <div className="w-14 h-14 bg-gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-5">
                      <cap.icon className="w-7 h-7 text-accent-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">{cap.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{cap.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-12">
              <Link to="/technologies">
                <Button variant="accent" size="lg" className="text-base px-8 py-6 h-auto">
                  Explore All Technologies <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Why Nelvro Section */}
        <section className="py-24 md:py-32 bg-white">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
                    Why Partner with{" "}
                    <span className="bg-gradient-hero bg-clip-text text-transparent">Nelvro</span>
                  </h2>
                  <div className="space-y-6">
                    {[
                      { title: "AI-Native Approach", description: "We integrate AI into every solution, ensuring your technology stays ahead of the curve." },
                      { title: "Flexible Engagement", description: "From dedicated teams to project-based work - choose what works best for you." },
                      { title: "Quality Assured", description: "Rigorous testing and QA processes ensure your product works flawlessly." },
                      { title: "End-to-End Delivery", description: "From concept to deployment and beyond - we're your complete technology partner." },
                    ].map((item, index) => (
                      <div key={index} className="flex gap-4">
                        <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                        <div>
                          <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                          <p className="text-muted-foreground">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="space-y-6">
                  <Card className="border bg-gradient-subtle">
                    <CardContent className="p-8">
                      <Shield className="w-10 h-10 text-primary mb-4" />
                      <h3 className="text-xl font-semibold mb-3">Trusted by 50+ Companies</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        From startups to enterprises, businesses trust Nelvro to deliver reliable technology solutions that scale.
                      </p>
                    </CardContent>
                  </Card>
                  <Card className="border bg-gradient-subtle">
                    <CardContent className="p-8">
                      <Rocket className="w-10 h-10 text-primary mb-4" />
                      <h3 className="text-xl font-semibold mb-3">Fast Time to Market</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        Agile development practices and ready talent pool ensure your projects launch on time, every time.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Fractional CTO Section */}
        <section className="py-24 md:py-32 bg-gradient-subtle">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                    <Crown className="w-4 h-4" />
                    Executive Leadership
                  </div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                    Hire a{" "}
                    <span className="bg-gradient-hero bg-clip-text text-transparent">Fractional CTO</span>
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                    Get experienced technology leadership on-demand. Strategic guidance, technical expertise, 
                    and team development without the full-time executive cost.
                  </p>
                  <div className="space-y-4 mb-8">
                    {[
                      "Technology strategy and roadmap",
                      "Architecture and technical decisions",
                      "Team hiring and mentorship",
                      "AI transformation initiatives",
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                        <span className="text-foreground">{item}</span>
                      </div>
                    ))}
                  </div>
                  <Link to="/fractional-cto">
                    <Button variant="accent" size="lg" className="text-base px-8 py-6 h-auto">
                      Learn More <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
                <div className="relative">
                  <Card className="border bg-white shadow-medium">
                    <CardContent className="p-10">
                      <Crown className="w-12 h-12 text-primary mb-6" />
                      <h3 className="text-2xl font-bold mb-4">Perfect For</h3>
                      <div className="space-y-4">
                        {[
                          { title: "Startups", desc: "Need technical leadership without full-time cost" },
                          { title: "Growing Businesses", desc: "Scaling technology with strategic guidance" },
                          { title: "Non-Tech Founders", desc: "Build your vision with a technical partner" },
                        ].map((item, index) => (
                          <div key={index} className="border-l-4 border-primary pl-4">
                            <h4 className="font-semibold">{item.title}</h4>
                            <p className="text-sm text-muted-foreground">{item.desc}</p>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 md:py-32 bg-gradient-hero">
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-8 tracking-tight max-w-3xl mx-auto">
              Ready to Build Something Amazing?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Let's discuss how Nelvro can help transform your ideas into powerful, intelligent solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link to="/contact">
                <Button variant="accent" size="xl" className="shadow-strong text-lg px-10 py-7 h-auto">
                  Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/case-studies">
                <Button variant="outline" size="xl" className="text-lg px-10 py-7 h-auto bg-transparent border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  View Case Studies
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;

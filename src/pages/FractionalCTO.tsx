import { ArrowRight, Brain, Shield, TrendingUp, Users, CheckCircle, Lightbulb, Target, Rocket, Briefcase, User } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const FractionalCTO = () => {
  const benefits = [
    {
      icon: Brain,
      title: "Strategic Technology Leadership",
      description: "Get C-level technology expertise without the full-time commitment. Shape your tech vision and roadmap.",
    },
    {
      icon: TrendingUp,
      title: "Scale When You Need",
      description: "Flexible engagement models that grow with your business. Pay for what you need, when you need it.",
    },
    {
      icon: Shield,
      title: "Risk Mitigation",
      description: "Avoid costly technical debt and wrong technology choices with experienced guidance.",
    },
    {
      icon: Users,
      title: "Team Development",
      description: "Build and mentor your technical team. Establish best practices and engineering culture.",
    },
  ];

  const services = [
    "Technology strategy and roadmap development",
    "Architecture design and technical decisions",
    "Engineering team hiring and mentorship",
    "Vendor and technology evaluation",
    "AI and digital transformation initiatives",
    "Technical due diligence for funding rounds",
    "Security and compliance oversight",
    "Product development acceleration",
  ];

  const idealFor = [
    {
      icon: Rocket,
      title: "Startups",
      description: "Early-stage companies needing technical leadership without the full-time cost.",
    },
    {
      icon: TrendingUp,
      title: "Growing Businesses",
      description: "Companies scaling their technology and needing strategic guidance.",
    },
    {
      icon: Lightbulb,
      title: "Non-Tech Founders",
      description: "Business leaders who need a technical partner to build their vision.",
    },
    {
      icon: Target,
      title: "Enterprises",
      description: "Large organizations needing specialized expertise for specific initiatives.",
    },
  ];

  const ctoProfiles = [
    {
      name: "Rahul",
      experience: "10+ years",
      specialty: "FinTech",
      description: "Built payment platforms serving 1M+ users. Expert in banking integrations, compliance, and secure financial systems.",
    },
    {
      name: "Priya",
      experience: "10+ years",
      specialty: "Healthcare",
      description: "Led technology for health platforms with 1M+ users. Specializes in HIPAA compliance, telemedicine, and health data systems.",
    },
    {
      name: "Amit",
      experience: "10+ years",
      specialty: "AI & Machine Learning",
      description: "Architected AI-powered platforms reaching 1M+ users. Deep expertise in LLMs, computer vision, and intelligent automation.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-20 pb-16">
        {/* Hero Section */}
        <section className="bg-gradient-subtle py-24 md:py-32">
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Brain className="w-4 h-4" />
              Executive Technology Leadership
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight max-w-4xl mx-auto">
              Hire a <span className="bg-gradient-hero bg-clip-text text-transparent">Fractional CTO</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-10">
              Get experienced technology leadership on-demand. Strategic guidance, technical expertise, 
              and team development without the full-time executive cost.
            </p>
            <Link to="/contact">
              <Button variant="accent" size="xl" className="text-lg px-10 py-7 h-auto">
                Schedule a Consultation <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="container mx-auto px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Why Hire a <span className="bg-gradient-hero bg-clip-text text-transparent">Fractional CTO?</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Access senior technology leadership tailored to your needs and budget.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card key={index} className="border hover:border-primary/50 transition-all duration-300 hover:shadow-medium bg-white">
                <CardContent className="p-10">
                  <div className="w-14 h-14 bg-gradient-hero rounded-2xl flex items-center justify-center mb-6">
                    <benefit.icon className="w-7 h-7 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTO Network Section */}
        <section className="bg-white py-24 md:py-32">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Briefcase className="w-4 h-4" />
                100+ CTOs on Our Platform
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Meet Our <span className="bg-gradient-hero bg-clip-text text-transparent">CTO Network</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Experienced technology leaders ready to guide your business across industries.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {ctoProfiles.map((cto, index) => (
                <Card key={index} className="border hover:border-primary/50 transition-all duration-300 hover:shadow-medium bg-gradient-subtle">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mb-6 mx-auto">
                      <User className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <div className="text-center mb-6">
                      <h3 className="text-xl font-bold mb-1">{cto.name}</h3>
                      <span className="text-sm text-primary font-medium">{cto.specialty}</span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 justify-center">
                        <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                          {cto.experience}
                        </span>
                        <span className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium">
                          1M+ Users
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm leading-relaxed text-center">
                        {cto.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-gradient-subtle py-24 md:py-32">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight">
                    What Our CTOs <span className="bg-gradient-hero bg-clip-text text-transparent">Deliver</span>
                  </h2>
                  <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                    Comprehensive technology leadership covering strategy, execution, and team development.
                  </p>
                  <Link to="/contact">
                    <Button variant="accent" size="lg" className="text-base px-8 py-6 h-auto">
                      Get Started <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                </div>
                <div className="space-y-4">
                  {services.map((service, index) => (
                    <div key={index} className="flex items-start gap-4 bg-white p-5 rounded-xl border border-border">
                      <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-foreground font-medium">{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ideal For Section */}
        <section className="container mx-auto px-6 lg:px-8 py-24 md:py-32">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Ideal <span className="bg-gradient-hero bg-clip-text text-transparent">For</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Fractional CTO services work for organizations at every stage.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {idealFor.map((item, index) => (
              <Card key={index} className="border hover:border-primary/50 transition-all duration-300 hover:shadow-medium bg-gradient-subtle">
                <CardContent className="p-8 text-center">
                  <div className="w-14 h-14 bg-gradient-accent rounded-2xl flex items-center justify-center mx-auto mb-5">
                    <item.icon className="w-7 h-7 text-accent-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 md:py-32 bg-gradient-hero">
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-8 tracking-tight max-w-3xl mx-auto">
              Ready for Strategic Tech Leadership?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Let us help you build the right technology foundation for your business growth.
            </p>
            <Link to="/contact">
              <Button variant="accent" size="xl" className="shadow-strong text-lg px-10 py-7 h-auto">
                Schedule a Call <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default FractionalCTO;
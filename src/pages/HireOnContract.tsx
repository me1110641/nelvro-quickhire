import { ArrowRight, CheckCircle, Clock, Shield, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/hero-tech.jpg";

const HireOnContract = () => {
  const benefits = [
    {
      icon: Clock,
      title: "Hire in 3 Days",
      description: "Get pre-screened developers from our network of 1000+ professionals in just 3 days.",
    },
    {
      icon: Shield,
      title: "7-Day Replacement Guarantee",
      description: "Not satisfied? Get a replacement developer within 7 days, no questions asked.",
    },
    {
      icon: Zap,
      title: "Fast Interviews",
      description: "Maximum 2 interview rounds. Most companies hire after just one round.",
    },
    {
      icon: Users,
      title: "1000+ Developers",
      description: "Access our extensive network of skilled developers across all major tech stacks.",
    },
  ];

  const techStacks = [
    { name: "React", category: "Frontend" },
    { name: "Angular", category: "Frontend" },
    { name: "Java", category: "Backend" },
    { name: "Python", category: "Backend" },
    { name: "Node.js", category: "Backend" },
    { name: "Android", category: "Mobile" },
    { name: "iOS", category: "Mobile" },
    { name: "React Native", category: "Mobile" },
    { name: "Flutter", category: "Mobile" },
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
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                  Hire the Best Pre Screened Developers in{" "}
                  <span className="bg-gradient-hero bg-clip-text text-transparent">3 Days</span>
                </h1>
                <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
                  Access our network of 1000+ pre-screened developers who work full-time with you as your extended team. Get the talent you need for your projects with our proven staff augmentation service.
                </p>
                <div className="flex flex-col sm:flex-row gap-5 pt-2">
                  <Link to="/contact">
                    <Button variant="accent" size="xl" className="text-lg px-8 py-6 h-auto">
                      Get Started <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link to="/technologies">
                    <Button variant="outline" size="xl" className="text-lg px-8 py-6 h-auto">
                      View Technologies
                    </Button>
                  </Link>
                </div>
                <div className="flex items-center gap-12 pt-6">
                  <div>
                    <div className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">1000+</div>
                    <div className="text-sm text-muted-foreground font-medium mt-1">Developers</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">3 Days</div>
                    <div className="text-sm text-muted-foreground font-medium mt-1">Avg. Hire Time</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold bg-gradient-hero bg-clip-text text-transparent">100%</div>
                    <div className="text-sm text-muted-foreground font-medium mt-1">Pre-Screened</div>
                  </div>
                </div>
              </div>
              <div className="relative lg:pl-8">
                <div className="absolute inset-0 bg-gradient-hero opacity-10 rounded-3xl blur-3xl"></div>
                <img
                  src={heroImage}
                  alt="Professional developers collaborating on technology projects"
                  className="relative rounded-3xl shadow-strong w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-24 md:py-32 bg-white">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Why Choose <span className="bg-gradient-hero bg-clip-text text-transparent">Nelvro</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                We make hiring developers simple, fast, and risk-free with our proven process.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {benefits.map((benefit, index) => (
                <Card key={index} className="border hover:border-primary/50 transition-all duration-300 hover:shadow-medium bg-gradient-subtle">
                  <CardContent className="p-8 text-center">
                    <div className="w-14 h-14 bg-gradient-hero rounded-2xl flex items-center justify-center mx-auto mb-5">
                      <benefit.icon className="w-7 h-7 text-primary-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">{benefit.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Levels Section */}
        <section className="py-24 md:py-32 bg-gradient-subtle">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                All Experience <span className="bg-gradient-hero bg-clip-text text-transparent">Levels</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                From junior developers to tech leads - we have the experience levels you need.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
              <Card className="border hover:border-primary/50 transition-all duration-300 hover:shadow-medium bg-white">
                <CardContent className="p-10 text-center">
                  <div className="text-3xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-4">
                    1-3 Years
                  </div>
                  <h3 className="text-xl font-semibold mb-4">SDE 1</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Junior developers ready to contribute to your projects with fresh skills and enthusiasm.
                  </p>
                </CardContent>
              </Card>
              <Card className="border hover:border-primary/50 transition-all duration-300 hover:shadow-medium bg-white">
                <CardContent className="p-10 text-center">
                  <div className="text-3xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-4">
                    2-4 Years
                  </div>
                  <h3 className="text-xl font-semibold mb-4">SDE 2</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Mid-level developers who can handle complex tasks and deliver quality solutions.
                  </p>
                </CardContent>
              </Card>
              <Card className="border hover:border-primary/50 transition-all duration-300 hover:shadow-medium bg-white">
                <CardContent className="p-10 text-center">
                  <div className="text-3xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-4">
                    4-6 Years
                  </div>
                  <h3 className="text-xl font-semibold mb-4">SDE 3</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Senior developers who can tackle complex challenges and mentor junior team members.
                  </p>
                </CardContent>
              </Card>
              <Card className="border hover:border-primary/50 transition-all duration-300 hover:shadow-medium bg-white">
                <CardContent className="p-10 text-center">
                  <div className="text-3xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-4">
                    6+ Years
                  </div>
                  <h3 className="text-xl font-semibold mb-4">Tech Lead</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Seasoned leaders who can architect solutions and guide your entire development team.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Tech Stacks Section */}
        <section className="py-24 md:py-32 bg-white">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Technologies We <span className="bg-gradient-hero bg-clip-text text-transparent">Cover</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                From frontend to backend to mobile - we have developers skilled in all major technologies.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-5xl mx-auto mb-12">
              {techStacks.map((tech, index) => (
                <div
                  key={index}
                  className="bg-gradient-subtle p-8 rounded-2xl border border-border hover:border-primary/50 transition-all duration-300 text-center shadow-soft hover:shadow-medium"
                >
                  <div className="font-semibold text-base mb-2">{tech.name}</div>
                  <div className="text-xs text-muted-foreground font-medium">{tech.category}</div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link to="/technologies">
                <Button variant="accent" size="lg" className="text-base px-8 py-6 h-auto">
                  View All Technologies <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 md:py-32 bg-gradient-subtle">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                Simple <span className="bg-gradient-hero bg-clip-text text-transparent">Process</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Get started with our streamlined hiring process in just four easy steps.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
              {[
                { step: "1", title: "Share Requirements", description: "Tell us about your project and the developers you need." },
                { step: "2", title: "Review Profiles", description: "We send you pre-screened developer profiles within 24 hours." },
                { step: "3", title: "Interview", description: "Interview candidates - most companies hire after just one round." },
                { step: "4", title: "Start in 3 Days", description: "Your new developer joins your team as your extended team and starts contributing immediately." },
              ].map((item, index) => (
                <div key={index} className="text-center relative">
                  <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center text-2xl font-bold text-accent-foreground mx-auto mb-6 shadow-medium">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Terms Section */}
        <section className="py-24 md:py-32 bg-white">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 tracking-tight">
                Flexible <span className="bg-gradient-hero bg-clip-text text-transparent">Terms</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border hover:border-primary/50 transition-all duration-300 bg-gradient-subtle">
                  <CardContent className="p-10">
                    <CheckCircle className="h-10 w-10 text-accent mb-6" />
                    <h3 className="text-xl font-semibold mb-4">30-Day Notice Period</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      End contracts with just 30 days written notice. Complete flexibility for your needs.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border hover:border-primary/50 transition-all duration-300 bg-gradient-subtle">
                  <CardContent className="p-10">
                    <CheckCircle className="h-10 w-10 text-accent mb-6" />
                    <h3 className="text-xl font-semibold mb-4">Simple Payment Terms</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We invoice in advance. Payment cleared within 30 days by end of month.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 md:py-32 bg-gradient-hero">
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-primary-foreground mb-8 tracking-tight max-w-3xl mx-auto">
              Ready to Build Your Team?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto leading-relaxed">
              Join hundreds of companies who trust Nelvro for their development needs.
            </p>
            <Link to="/contact">
              <Button variant="accent" size="xl" className="shadow-strong text-lg px-10 py-7 h-auto">
                Get Started Today <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HireOnContract;

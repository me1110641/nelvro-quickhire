import { ArrowRight, CheckCircle, Clock, Shield, Users, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import heroImage from "@/assets/hero-tech.jpg";

const Index = () => {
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
        <section className="relative pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-hero opacity-5"></div>
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  Hire the Best Pre Screened Developers in{" "}
                  <span className="bg-gradient-hero bg-clip-text text-transparent">3 Days</span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground">
                  Access our network of 1000+ pre-screened developers who work full-time with you as your extended team. Get the talent you need for your projects with our proven staff augmentation service.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/contact">
                    <Button variant="accent" size="xl">
                      Get Started <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link to="/technologies">
                    <Button variant="outline" size="xl">
                      View Technologies
                    </Button>
                  </Link>
                </div>
                <div className="flex items-center space-x-8 pt-4">
                  <div>
                    <div className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">1000+</div>
                    <div className="text-sm text-muted-foreground">Developers</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">3 Days</div>
                    <div className="text-sm text-muted-foreground">Avg. Hire Time</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold bg-gradient-hero bg-clip-text text-transparent">100%</div>
                    <div className="text-sm text-muted-foreground">Pre-Screened</div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-hero opacity-20 rounded-2xl blur-3xl"></div>
                <img
                  src={heroImage}
                  alt="Professional developers collaborating on technology projects"
                  className="relative rounded-2xl shadow-strong w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-16 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Choose <span className="bg-gradient-hero bg-clip-text text-transparent">Nelvro</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                We make hiring developers simple, fast, and risk-free with our proven process.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-medium">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-hero rounded-xl flex items-center justify-center mx-auto mb-4">
                      <benefit.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Experience Levels Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                All Experience <span className="bg-gradient-hero bg-clip-text text-transparent">Levels</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From junior developers to tech leads - we have the experience levels you need.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
              <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-medium">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">
                    2+ Years
                  </div>
                  <h3 className="text-xl font-semibold mb-2">SDE I</h3>
                  <p className="text-muted-foreground">
                    Junior developers ready to contribute to your projects with fresh skills and enthusiasm.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-medium">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">
                    5+ Years
                  </div>
                  <h3 className="text-xl font-semibold mb-2">SDE II / Senior</h3>
                  <p className="text-muted-foreground">
                    Experienced developers who can tackle complex challenges and mentor junior team members.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-2 hover:border-primary transition-all duration-300 hover:shadow-medium">
                <CardContent className="p-6 text-center">
                  <div className="text-2xl font-bold bg-gradient-accent bg-clip-text text-transparent mb-2">
                    10+ Years
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Tech Lead</h3>
                  <p className="text-muted-foreground">
                    Seasoned leaders who can architect solutions and guide your entire development team.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Tech Stacks Section */}
        <section className="py-16 bg-gradient-subtle">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Technologies We <span className="bg-gradient-hero bg-clip-text text-transparent">Cover</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From frontend to backend to mobile - we have developers skilled in all major technologies.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 max-w-4xl mx-auto mb-8">
              {techStacks.map((tech, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-lg border-2 border-border hover:border-primary transition-all duration-300 text-center shadow-soft hover:shadow-medium"
                >
                  <div className="font-semibold mb-1">{tech.name}</div>
                  <div className="text-xs text-muted-foreground">{tech.category}</div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link to="/technologies">
                <Button variant="accent" size="lg">
                  View All Technologies <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Simple <span className="bg-gradient-hero bg-clip-text text-transparent">Process</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Get started with our streamlined hiring process in just four easy steps.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {[
                { step: "1", title: "Share Requirements", description: "Tell us about your project and the developers you need." },
                { step: "2", title: "Review Profiles", description: "We send you pre-screened developer profiles within 24 hours." },
                { step: "3", title: "Interview", description: "Interview candidates - most companies hire after just one round." },
                { step: "4", title: "Start in 3 Days", description: "Your new developer joins your team as your extended team and starts contributing immediately." },
              ].map((item, index) => (
                <div key={index} className="text-center relative">
                  <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center text-2xl font-bold text-accent-foreground mx-auto mb-4 shadow-medium">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Terms Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                Flexible <span className="bg-gradient-hero bg-clip-text text-transparent">Terms</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 hover:border-primary transition-all duration-300">
                  <CardContent className="p-6">
                    <CheckCircle className="h-8 w-8 text-accent mb-4" />
                    <h3 className="text-xl font-semibold mb-2">30-Day Notice Period</h3>
                    <p className="text-muted-foreground">
                      End contracts with just 30 days written notice. Complete flexibility for your needs.
                    </p>
                  </CardContent>
                </Card>
                <Card className="border-2 hover:border-primary transition-all duration-300">
                  <CardContent className="p-6">
                    <CheckCircle className="h-8 w-8 text-accent mb-4" />
                    <h3 className="text-xl font-semibold mb-2">Simple Payment Terms</h3>
                    <p className="text-muted-foreground">
                      We invoice in advance. Payment cleared within 30 days by end of month.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-hero">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
              Ready to Build Your Team?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Join hundreds of companies who trust Nelvro for their development needs.
            </p>
            <Link to="/contact">
              <Button variant="accent" size="xl" className="shadow-strong">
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

export default Index;

import { CheckCircle, TrendingUp, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const CaseStudies = () => {
  const caseStudies = [
    {
      title: "FinTech Startup Scales Development Team",
      client: "TechPay Solutions",
      challenge: "Needed to scale their development team by 10 developers in 2 weeks for a critical product launch.",
      solution: "Provided 10 pre-screened full-stack developers (React + Node.js) within 3 days. Team integrated seamlessly with existing processes.",
      results: [
        "Product launched on schedule",
        "30% reduction in hiring time",
        "Zero onboarding delays",
      ],
      metrics: {
        developers: "10",
        timeframe: "3 days",
        retention: "100%",
      },
    },
    {
      title: "E-commerce Platform Mobile Expansion",
      client: "ShopGlobal Inc.",
      challenge: "Required mobile developers to build iOS and Android apps simultaneously while maintaining quality standards.",
      solution: "Deployed 6 mobile developers (3 iOS, 3 Android) with e-commerce experience. All developers had previous retail platform experience.",
      results: [
        "Both apps launched within 4 months",
        "4.8+ star rating on app stores",
        "50% faster than in-house timeline",
      ],
      metrics: {
        developers: "6",
        timeframe: "2 days",
        retention: "100%",
      },
    },
    {
      title: "Enterprise Migration to Microservices",
      client: "GlobalCorp Industries",
      challenge: "Legacy system migration requiring specialized Java and Python developers with microservices architecture experience.",
      solution: "Assembled a team of 8 senior backend developers with proven migration experience. Implemented agile practices and knowledge transfer.",
      results: [
        "Migration completed 2 months ahead of schedule",
        "Zero downtime during transition",
        "20% improvement in system performance",
      ],
      metrics: {
        developers: "8",
        timeframe: "3 days",
        retention: "87.5%",
      },
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-20 pb-16">
        {/* Hero Section */}
        <section className="bg-gradient-subtle py-24 md:py-32">
          <div className="container mx-auto px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-8 tracking-tight max-w-4xl mx-auto">
              Success <span className="bg-gradient-hero bg-clip-text text-transparent">Stories</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              See how leading companies have accelerated their development with our pre-screened talent network.
            </p>
          </div>
        </section>

        {/* Case Studies */}
        <section className="container mx-auto px-6 lg:px-8 py-24 md:py-32">
          <div className="space-y-10 max-w-7xl mx-auto">
            {caseStudies.map((study, index) => (
              <Card key={index} className="border hover:border-primary/50 transition-all duration-300 shadow-soft hover:shadow-medium bg-white">
                <CardContent className="p-10 lg:p-12">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                      <h2 className="text-3xl font-bold mb-3">{study.title}</h2>
                      <p className="text-base text-muted-foreground mb-8">Client: {study.client}</p>
                      
                      <div className="space-y-6">
                        <div>
                          <h3 className="font-semibold text-primary mb-3 text-lg">Challenge</h3>
                          <p className="text-muted-foreground leading-relaxed">{study.challenge}</p>
                        </div>
                        
                        <div>
                          <h3 className="font-semibold text-primary mb-3 text-lg">Solution</h3>
                          <p className="text-muted-foreground leading-relaxed">{study.solution}</p>
                        </div>
                        
                        <div>
                          <h3 className="font-semibold text-primary mb-3 text-lg">Results</h3>
                          <ul className="space-y-3">
                            {study.results.map((result, resultIndex) => (
                              <li key={resultIndex} className="flex items-start space-x-3">
                                <CheckCircle className="h-6 w-6 text-accent flex-shrink-0 mt-0.5" />
                                <span className="text-muted-foreground leading-relaxed">{result}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Metrics Sidebar */}
                    <div className="space-y-6">
                      <div className="bg-gradient-subtle p-8 rounded-2xl border border-border">
                        <Users className="h-10 w-10 text-primary mb-4" />
                        <div className="text-4xl font-bold mb-2">{study.metrics.developers}</div>
                        <div className="text-sm text-muted-foreground font-medium">Developers Deployed</div>
                      </div>
                      
                      <div className="bg-gradient-subtle p-8 rounded-2xl border border-border">
                        <TrendingUp className="h-10 w-10 text-accent mb-4" />
                        <div className="text-4xl font-bold mb-2">{study.metrics.timeframe}</div>
                        <div className="text-sm text-muted-foreground font-medium">Hiring Timeframe</div>
                      </div>
                      
                      <div className="bg-gradient-subtle p-8 rounded-2xl border border-border">
                        <CheckCircle className="h-10 w-10 text-accent mb-4" />
                        <div className="text-4xl font-bold mb-2">{study.metrics.retention}</div>
                        <div className="text-sm text-muted-foreground font-medium">Retention Rate</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudies;

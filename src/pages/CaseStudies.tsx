import { CheckCircle, TrendingUp, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const CaseStudies = () => {
  const caseStudies = [
    {
      title: "Fixed Deposit Platform & Banking Integrations",
      challenge: "A financial platform needed a scalable core system to process millions of daily data points and connect reliably with multiple banks.",
      solution: "Designed the fixed-deposit platform and led a five-person cross-functional engineering pod. Built bank API integrations, abstract data models, schema parsers, and secure SSO.",
      results: [
        "Supported millions of daily data points",
        "Integrated major banking APIs with encrypted data sharing",
        "Automated platform metrics for business insights",
      ],
      metrics: [
        { icon: TrendingUp, value: "Millions", label: "Daily data points" },
        { icon: Users, value: "5", label: "Cross-functional engineers" },
        { icon: CheckCircle, value: "Within a week", label: "Hiring timeframe" },
      ],
    },
    {
      title: "B2B Social Commerce Engine",
      challenge: "A B2B commerce product needed to generate feeds at scale while keeping data processing efficient and infrastructure spend in check.",
      solution: "Built the platform from the ground up, with feed-generation algorithms, caching layers, and distributed processing jobs.",
      results: [
        "Reduced infrastructure costs by 40%",
        "Added high-performance feed generation and caching",
        "Enabled distributed processing for platform workloads",
      ],
      metrics: [
        { icon: TrendingUp, value: "40%", label: "Lower infrastructure costs" },
        { icon: Users, value: "0 to 1", label: "Platform build" },
        { icon: CheckCircle, value: "Within a week", label: "Hiring timeframe" },
      ],
    },
    {
      title: "Multi-terabyte Data Migration & Notifications",
      challenge: "A financial platform needed to move a large NoSQL data estate to PostgreSQL while maintaining reliable data quality and business notifications.",
      solution: "Planned resilient schemas and indexing, added automated validation with Spark and Pandas, and developed v2 APIs and an event-driven notification system.",
      results: [
        "Migrated multi-terabyte datasets from NoSQL to PostgreSQL",
        "Added automated data validation and resilient indexing",
        "Improved message delivery reliability with webhooks and AWS SQS",
      ],
      metrics: [
        { icon: TrendingUp, value: "Multi-terabyte", label: "Data migration" },
        { icon: Users, value: "PostgreSQL", label: "Target database" },
        { icon: CheckCircle, value: "Within a week", label: "Hiring timeframe" },
      ],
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
                      <h2 className="text-3xl font-bold mb-8">{study.title}</h2>
                      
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
                      {study.metrics.map((metric, metricIndex) => {
                        const Icon = metric.icon;

                        return (
                          <div key={metric.label} className="bg-gradient-subtle p-8 rounded-2xl border border-border">
                            <Icon className={`h-10 w-10 mb-4 ${metricIndex === 0 ? "text-primary" : "text-accent"}`} />
                            <div className="text-4xl font-bold mb-2">{metric.value}</div>
                            <div className="text-sm text-muted-foreground font-medium">{metric.label}</div>
                          </div>
                        );
                      })}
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

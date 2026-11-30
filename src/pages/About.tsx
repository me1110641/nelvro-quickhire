import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const SectionLabel = ({ children }: { children: string }) => (
  <p className="mb-4 text-xs font-semibold uppercase tracking-normal text-primary">
    {children}
  </p>
);

const About = () => {
  useEffect(() => {
    const previousTitle = document.title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag?.getAttribute("content");

    document.title = "About Nelvro | AI-Native Digital Transformation & Engineering";
    descriptionTag?.setAttribute(
      "content",
      "Discover Nelvro's vision, engineering foundations and AI-native approach to digital transformation, intelligent automation and technology consulting.",
    );

    return () => {
      document.title = previousTitle;
      if (descriptionTag && previousDescription !== null && previousDescription !== undefined) {
        descriptionTag.setAttribute("content", previousDescription);
      }
    };
  }, []);

  const philosophy = [
    {
      number: "01",
      title: "Business outcomes before technology",
      description: "We start by understanding the business challenge. Technology is a means to create value, not an objective in itself.",
    },
    {
      number: "02",
      title: "Intelligence by design",
      description: "AI should not be an afterthought. We consider intelligence from the start wherever it can add meaningful value.",
    },
    {
      number: "03",
      title: "Engineering excellence matters",
      description: "Great technology takes strong fundamentals, thoughtful architecture, disciplined execution and a commitment to quality.",
    },
    {
      number: "04",
      title: "Humans and AI are better together",
      description: "The greatest opportunities come from combining human judgment, creativity and expertise with artificial intelligence.",
    },
  ];

  const dimensions = [
    {
      number: "01",
      title: "How we think",
      description: "We look for ways intelligence, automation and better technology can improve business outcomes—not simply reproduce existing processes.",
    },
    {
      number: "02",
      title: "What we build",
      description: "We create intelligent applications, AI agents, automated workflows and connected digital systems for meaningful business challenges.",
    },
    {
      number: "03",
      title: "How we engineer",
      description: "We combine AI-assisted development, modern engineering practices, automated quality assurance and human oversight.",
    },
  ];

  const capabilities = [
    {
      number: "01",
      title: "AI & Intelligent Automation",
      description: "Identify AI opportunities, automate complex workflows and build intelligent systems that improve operational efficiency.",
      link: "/contact",
      cta: "Explore AI & Automation",
    },
    {
      number: "02",
      title: "Digital & AI Engineering",
      description: "Design, develop and modernize digital products with strong engineering foundations and AI-native practices.",
      link: "/contact",
      cta: "Explore Digital Engineering",
    },
    {
      number: "03",
      title: "Engineering Talent",
      description: "Extend technology capabilities with experienced engineers, AI specialists and dedicated development teams.",
      link: "/hire-on-contract",
      cta: "Explore Engineering Talent",
    },
  ];

  const partnershipPrinciples = [
    {
      title: "Understand before building",
      description: "We learn your business, challenges and objectives before recommending technology.",
    },
    {
      title: "Take ownership",
      description: "We bring accountability and care for the quality of the work, from decisions through delivery.",
    },
    {
      title: "Communicate transparently",
      description: "Clarity, honest communication and collaboration are essential to a strong partnership.",
    },
    {
      title: "Think long term",
      description: "We focus on scalable solutions and sustainable relationships, not just individual deliverables.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 pt-20">
        <section className="border-b border-border bg-background">
          <div className="container mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 px-6 py-10 md:gap-12 md:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:py-24">
            <div className="max-w-2xl">
              <SectionLabel>About Nelvro</SectionLabel>
              <h1 className="max-w-xl text-2xl font-medium leading-tight tracking-normal text-foreground md:text-5xl">
                Building for a world where intelligence is fundamental.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground md:mt-7 md:text-lg">
                Nelvro is an AI-native digital transformation and engineering company bringing together artificial intelligence, business understanding and exceptional engineering talent to help organizations build for the future.
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground md:mt-4 md:text-base">
                We believe technology should do more than support businesses. It should fundamentally improve how they operate, innovate and grow.
              </p>
            </div>

            <div
              role="img"
              aria-label="Business understanding, artificial intelligence and engineering converge to create better business outcomes"
              className="relative mx-auto w-full max-w-[500px] overflow-hidden border border-border bg-secondary/30 p-3 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">From insight to impact</span>
                <span className="font-mono text-xs text-primary">N / 01</span>
              </div>
              <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-2 py-3 sm:gap-4 sm:py-14">
                <div className="space-y-2 sm:space-y-3">
                  <div className="border border-border bg-background p-2.5 sm:p-4">
                    <span className="block font-mono text-xs text-primary">01</span>
                    <span className="mt-1.5 block text-sm font-medium text-foreground sm:mt-2">Business context</span>
                    <span className="mt-1 hidden text-xs leading-relaxed text-muted-foreground sm:block">People · needs · goals</span>
                  </div>
                  <div className="hidden border border-border bg-background p-2.5 sm:block sm:p-4">
                    <span className="block font-mono text-xs text-accent">02</span>
                    <span className="mt-1.5 block text-sm font-medium text-foreground sm:mt-2">Human insight</span>
                    <span className="mt-1 hidden text-xs leading-relaxed text-muted-foreground sm:block">Judgment · creativity</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2 text-primary" aria-hidden="true">
                  <span className="h-px w-4 bg-primary/50 sm:w-7" />
                  <span className="h-8 w-8 border border-primary/40 bg-primary/10 sm:h-12 sm:w-12" />
                  <span className="h-px w-4 bg-primary/50 sm:w-7" />
                </div>
                <div className="space-y-2 sm:space-y-3">
                  <div className="border border-primary/30 bg-primary/5 p-2.5 sm:p-4">
                    <span className="block font-mono text-xs text-primary">03</span>
                    <span className="mt-1.5 block text-sm font-medium text-foreground sm:mt-2">Intelligence</span>
                    <span className="mt-1 hidden text-xs leading-relaxed text-muted-foreground sm:block">AI · automation</span>
                  </div>
                  <div className="hidden border border-border bg-background p-2.5 sm:block sm:p-4">
                    <span className="block font-mono text-xs text-accent">04</span>
                    <span className="mt-1.5 block text-sm font-medium text-foreground sm:mt-2">Engineering</span>
                    <span className="mt-1 hidden text-xs leading-relaxed text-muted-foreground sm:block">Systems · delivery</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-border pt-4">
                <span className="text-sm font-medium text-foreground">Better ways of working</span>
                <span className="h-2 w-2 bg-accent" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-secondary/20">
          <div className="container mx-auto max-w-7xl px-6 py-16 md:py-20 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <SectionLabel>Our foundations</SectionLabel>
                <h2 className="max-w-md text-3xl font-medium leading-tight tracking-normal text-foreground md:text-4xl">
                  Strong engineering roots. Deep business understanding.
                </h2>
              </div>
              <div>
                <p className="max-w-3xl leading-relaxed text-muted-foreground">
                  Nelvro brings together leadership and engineering expertise from some of India’s leading academic institutions, including IIT Delhi, IIM Calcutta and NIT Calicut.
                </p>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
                  Our foundation combines technical excellence, business strategy and entrepreneurial thinking, helping us approach technology challenges from both an engineering and a business perspective. Meaningful transformation happens when the right technology meets a deep understanding of business.
                </p>
              </div>
            </div>
            <div className="mt-12 grid border-y border-border sm:grid-cols-3">
              {[
                "IIT Delhi",
                "IIM Calcutta",
                "NIT Calicut",
              ].map((institution, index) => (
                <div key={institution} className={`flex min-h-24 items-center gap-4 py-6 sm:px-6 ${index > 0 ? "border-t border-border sm:border-l sm:border-t-0" : ""}`}>
                  <span className="font-mono text-xs text-accent">0{index + 1}</span>
                  <span className="text-xl font-medium text-foreground md:text-2xl">{institution}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              These are educational backgrounds of members of Nelvro’s leadership team; no institutional affiliation or endorsement is implied.
            </p>
          </div>
        </section>

        <section className="border-b border-border bg-background">
          <div className="container mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-8">
            <div>
              <SectionLabel>Our purpose</SectionLabel>
              <h2 className="max-w-xl text-3xl font-medium leading-tight tracking-normal text-foreground md:text-4xl">
                The next generation of businesses will not simply use AI. They will be built around it.
              </h2>
            </div>
            <div>
              <p className="leading-relaxed text-muted-foreground">
                For decades, technology has helped businesses digitize processes, improve efficiency and create new opportunities. Artificial intelligence represents a more fundamental shift.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                It gives businesses the opportunity to rethink how work gets done, how decisions are made, how customers are served and how products are built.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                At Nelvro, we believe this transformation requires more than adopting new tools. It takes business understanding, modern engineering and artificial intelligence working together to create fundamentally better systems. We exist to help organizations navigate this transition and turn emerging technology into meaningful business outcomes.
              </p>
            </div>
            <div className="lg:col-span-2">
              <div className="grid border-y border-border md:grid-cols-3">
                {[
                  { title: "Traditional systems", detail: "Digitize the work already being done" },
                  { title: "Digital businesses", detail: "Connect people, products and processes" },
                  { title: "AI-native businesses", detail: "Build intelligence into how work happens" },
                ].map((stage, index) => (
                  <div key={stage.title} className={`relative py-6 md:px-6 ${index > 0 ? "border-t border-border md:border-l md:border-t-0" : ""}`}>
                    <span className="font-mono text-xs text-primary">0{index + 1}</span>
                    <h3 className="mt-3 text-lg font-medium text-foreground">{stage.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{stage.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-secondary/20">
          <div className="container mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-8">
            <SectionLabel>Our vision and mission</SectionLabel>
            <div className="grid gap-10 md:grid-cols-2 md:gap-16">
              <div className="border-t-2 border-primary pt-6">
                <p className="text-sm font-medium text-primary">Our vision</p>
                <h2 className="mt-4 max-w-lg text-2xl font-medium leading-snug tracking-normal text-foreground md:text-3xl">
                  To help build a world where businesses operate with intelligence at their core.
                </h2>
                <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
                  We envision a future where artificial intelligence, automation and human expertise work together to help businesses become more productive, adaptable and capable of creating greater value.
                </p>
              </div>
              <div className="border-t-2 border-accent pt-6">
                <p className="text-sm font-medium text-accent">Our mission</p>
                <h2 className="mt-4 max-w-lg text-2xl font-medium leading-snug tracking-normal text-foreground md:text-3xl">
                  To turn the potential of intelligent technology into real business impact.
                </h2>
                <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
                  We help organizations bridge the gap between technological possibilities and practical business outcomes through AI, automation, digital engineering and exceptional talent.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-background">
          <div className="container mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-8">
            <div className="max-w-2xl">
              <SectionLabel>What we believe</SectionLabel>
              <h2 className="text-3xl font-medium leading-tight tracking-normal text-foreground md:text-4xl">
                Technology is powerful when it solves the right problems.
              </h2>
            </div>
            <div className="mt-12 grid border-t border-border sm:grid-cols-2">
              {philosophy.map((item, index) => (
                <article key={item.number} className={`py-7 sm:px-7 ${index % 2 === 1 ? "sm:border-l sm:border-border" : ""} ${index > 1 ? "border-t border-border" : ""}`}>
                  <span className="font-mono text-sm text-accent">{item.number}</span>
                  <h3 className="mt-3 text-xl font-medium text-foreground">{item.title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-secondary/20">
          <div className="container mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-8">
            <div className="max-w-3xl">
              <SectionLabel>The Nelvro difference</SectionLabel>
              <h2 className="text-3xl font-medium leading-tight tracking-normal text-foreground md:text-4xl">
                AI is not just what we build. It’s how we think and work.
              </h2>
              <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
                Being AI-native means approaching business challenges, technology decisions and engineering processes differently—recognizing where intelligence can help, and pairing it with strong engineering practices.
              </p>
            </div>
            <div className="mt-12 grid border-y border-border md:grid-cols-3">
              {dimensions.map((dimension, index) => (
                <article key={dimension.number} className={`py-7 md:px-6 ${index > 0 ? "border-t border-border md:border-l md:border-t-0" : ""}`}>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-primary">{dimension.number}</span>
                    <span className="h-px flex-1 bg-border" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 text-xl font-medium text-foreground">{dimension.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{dimension.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-background">
          <div className="container mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-8">
            <SectionLabel>What we bring together</SectionLabel>
            <h2 className="max-w-3xl text-3xl font-medium leading-tight tracking-normal text-foreground md:text-4xl">
              Business understanding. Intelligent technology. Exceptional engineering.
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              We combine three complementary capabilities to help organizations transform how they operate, build and scale.
            </p>
            <div className="mt-12 grid border-t border-border md:grid-cols-3">
              {capabilities.map((capability, index) => (
                <article key={capability.number} className={`flex flex-col items-start py-7 md:px-6 ${index > 0 ? "border-t border-border md:border-l md:border-t-0" : ""}`}>
                  <span className="font-mono text-xs text-accent">{capability.number}</span>
                  <h3 className="mt-4 text-xl font-medium text-foreground">{capability.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{capability.description}</p>
                  <Button asChild variant="link" className="mt-5 h-auto justify-start p-0 text-sm">
                    <Link to={capability.link}>
                      {capability.cta}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-secondary/20">
          <div className="container mx-auto grid max-w-7xl gap-12 px-6 py-20 md:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-8">
            <div>
              <SectionLabel>Our partnership philosophy</SectionLabel>
              <h2 className="max-w-lg text-3xl font-medium leading-tight tracking-normal text-foreground md:text-4xl">
                More than a technology vendor. A partner in building what’s next.
              </h2>
              <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">
                Successful technology partnerships are built on shared understanding, transparency and ownership. We align technology decisions with your objectives and work together to create solutions that deliver lasting value.
              </p>
            </div>
            <div className="divide-y divide-border border-y border-border">
              {partnershipPrinciples.map((principle, index) => (
                <article key={principle.title} className="grid gap-2 py-5 sm:grid-cols-[1fr_1.2fr] sm:gap-6">
                  <h3 className="font-medium text-foreground">
                    <span className="mr-3 font-mono text-xs text-accent">0{index + 1}</span>
                    {principle.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{principle.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-background">
          <div className="container mx-auto max-w-7xl px-6 py-20 md:py-24 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <SectionLabel>Experience that matters</SectionLabel>
                <h2 className="max-w-md text-3xl font-medium leading-tight tracking-normal text-foreground md:text-4xl">
                  Strong foundations. Real-world execution.
                </h2>
              </div>
              <div>
                <p className="max-w-3xl leading-relaxed text-muted-foreground">
                  Experience across business strategy, software engineering, product development and technology delivery helps us approach complex challenges with both strategic understanding and practical execution.
                </p>
                <div className="mt-8 grid gap-8 sm:grid-cols-2">
                  <div className="border-t border-border pt-5">
                    <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Company metrics</p>
                    <div className="mt-5 grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-3xl font-medium text-foreground">100+</p>
                        <p className="mt-1 text-sm text-muted-foreground">Projects delivered</p>
                      </div>
                      <div>
                        <p className="text-3xl font-medium text-foreground">50+</p>
                        <p className="mt-1 text-sm text-muted-foreground">Clients</p>
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-border pt-5">
                    <p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">Experience and network</p>
                    <div className="mt-5 grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-3xl font-medium text-foreground">10+</p>
                        <p className="mt-1 text-sm text-muted-foreground">Years of collective experience</p>
                      </div>
                      <div>
                        <p className="text-3xl font-medium text-foreground">1,000+</p>
                        <p className="mt-1 text-sm text-muted-foreground">Developers in the network</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-10 border-t border-border pt-6">
              <Link to="/case-studies" className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-accent">
                Explore our case studies <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-secondary/30">
          <div className="container mx-auto max-w-4xl px-6 py-20 text-center md:py-24 lg:px-8">
            <SectionLabel>The future we’re building toward</SectionLabel>
            <h2 className="text-3xl font-medium leading-tight tracking-normal text-foreground md:text-4xl">
              The future of business is intelligent. Let’s build it together.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted-foreground">
              Whether you’re exploring AI opportunities, transforming business operations, building your next digital product or scaling your engineering capabilities, we’re here to help you move forward.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild variant="accent" size="lg">
                <Link to="/contact">Get Started</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
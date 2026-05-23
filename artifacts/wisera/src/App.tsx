import { useState } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/hooks/use-toast";
import { TooltipProvider } from "@/components/ui/tooltip";
import { motion, AnimatePresence } from "framer-motion";
import {
  HeartHandshake,
  ShieldCheck,
  BrainCircuit,
  Network,
  GitMerge,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

const FadeIn = ({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "The Story", href: "#story" },
    { label: "Living Graph", href: "#graph" },
    { label: "Agents", href: "#agents" },
    { label: "Impact", href: "#impact" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5"
      style={{ background: "hsla(var(--background)/0.85)", backdropFilter: "blur(16px)" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-serif text-2xl font-semibold text-primary">
          Wisera
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#join"
            className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full transition-all duration-200 hover:opacity-90"
            style={{ boxShadow: "0 0 24px hsla(var(--primary)/0.35)" }}
          >
            Join Waitlist
          </a>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
          data-testid="button-mobile-menu"
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-b border-white/5"
            style={{ background: "hsl(var(--background))" }}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-lg text-muted-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

function WaitlistForm() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast({
      title: "Welcome to the future of connection.",
      description: "You've been added to the Wisera waitlist.",
    });
    setEmail("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-md mx-auto items-center gap-2 relative mt-8"
    >
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        data-testid="input-email"
        className="flex-1 rounded-full px-6 py-4 focus:outline-none text-foreground placeholder:text-muted-foreground"
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.12)",
        }}
      />
      <button
        type="submit"
        data-testid="button-join-waitlist"
        className="absolute right-2 bg-primary text-primary-foreground p-2.5 rounded-full transition-all duration-200 hover:opacity-90"
      >
        <ArrowRight size={20} />
      </button>
    </form>
  );
}

function HeroOrb({ className }: { className?: string }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
    />
  );
}

function LandingPage() {
  return (
    <div
      className="min-h-screen bg-background overflow-x-hidden text-foreground"
      style={{ WebkitFontSmoothing: "antialiased" }}
    >
      <Navigation />

      {/* ── HERO ── */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-24 overflow-hidden">
        <HeroOrb
          className="w-[700px] h-[700px] opacity-20 -top-40 -left-40"
          style={{ background: "hsl(var(--primary))" }}
        />
        <HeroOrb
          className="w-[500px] h-[500px] opacity-10 top-20 right-0"
          style={{ background: "hsl(var(--accent))" }}
        />
        <HeroOrb
          className="w-[400px] h-[400px] opacity-15 bottom-0 left-1/3"
          style={{ background: "hsl(var(--secondary))" }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <FadeIn>
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-primary text-sm font-medium mb-10"
              style={{
                background: "hsla(var(--primary)/0.1)",
                border: "1px solid hsla(var(--primary)/0.25)",
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Predicting connection before people feel alone
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-medium leading-[1.05] mb-8 tracking-tight">
              AI shouldn't replace humans.
              <br />
              <span className="text-muted-foreground">It should strengthen us.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Wisera is a proactive social intelligence platform that predicts and
              fosters meaningful relationships between generations — before connection
              breaks down.
            </p>
          </FadeIn>

          <FadeIn delay={0.45}>
            <WaitlistForm />
          </FadeIn>

          <FadeIn delay={0.6}>
            <p className="mt-4 text-xs text-muted-foreground opacity-60">
              Privacy-first. Human-approved. Built with care.
            </p>
          </FadeIn>
        </div>

        {/* Scroll hint */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div
            className="w-px h-16 mx-auto opacity-20"
            style={{ background: "linear-gradient(to bottom, hsl(var(--foreground)), transparent)" }}
          />
        </motion.div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section className="py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                stat: "1 in 4",
                label: "adults report feeling lonely",
                sub: "Loneliness is now classified as a public health crisis worldwide.",
              },
              {
                stat: "50M+",
                label: "children lack mentorship access",
                sub:
                  "Millions of kids grow up without guidance from experienced adults in their communities.",
              },
              {
                stat: "$0",
                label: "intergenerational wisdom transferred",
                sub:
                  "Retirees hold decades of knowledge with nowhere to share it meaningfully.",
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div
                  className="p-8 rounded-3xl h-full"
                  style={{
                    background: "hsla(var(--card)/1)",
                    border: "1px solid hsla(var(--card-border)/1)",
                  }}
                >
                  <div className="text-4xl md:text-5xl font-serif font-medium text-primary mb-3">
                    {item.stat}
                  </div>
                  <div className="text-lg font-medium mb-3">{item.label}</div>
                  <div className="text-sm text-muted-foreground leading-relaxed">
                    {item.sub}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE STORY ── */}
      <section id="story" className="py-32 relative">
        <HeroOrb
          className="w-[600px] h-[600px] opacity-8 top-0 right-0"
          style={{ background: "hsl(var(--primary))" }}
        />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Visual card */}
            <FadeIn>
              <div
                className="relative rounded-[2rem] overflow-hidden aspect-square flex flex-col justify-between p-10"
                style={{
                  background:
                    "linear-gradient(135deg, hsla(var(--primary)/0.15) 0%, hsla(var(--secondary)/0.1) 100%)",
                  border: "1px solid hsla(var(--primary)/0.15)",
                }}
              >
                <div className="text-sm font-medium text-primary uppercase tracking-widest">
                  Wisera Match
                </div>

                <div className="space-y-4">
                  {[
                    {
                      name: "Margaret",
                      role: "Retired Teacher",
                      detail: "Wisdom, patience, storytelling",
                      color: "var(--primary)",
                    },
                    {
                      name: "Alex",
                      role: "Age 10 — Student",
                      detail: "Curious, loves science, needs reading support",
                      color: "var(--accent)",
                    },
                  ].map((person) => (
                    <div
                      key={person.name}
                      className="p-5 rounded-2xl"
                      style={{
                        background: "hsla(var(--background)/0.6)",
                        border: `1px solid hsl(${person.color} / 0.2)`,
                      }}
                    >
                      <div
                        className="text-xs font-semibold uppercase tracking-widest mb-1"
                        style={{ color: `hsl(${person.color})` }}
                      >
                        {person.role}
                      </div>
                      <div className="font-serif text-xl">{person.name}</div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {person.detail}
                      </div>
                    </div>
                  ))}
                </div>

                <div
                  className="text-center py-3 rounded-2xl text-sm font-semibold"
                  style={{
                    background: "hsla(var(--primary)/0.15)",
                    border: "1px solid hsla(var(--primary)/0.3)",
                    color: "hsl(var(--primary))",
                  }}
                >
                  Compatibility Score: 97%
                </div>
              </div>
            </FadeIn>

            {/* Story text */}
            <div>
              <FadeIn>
                <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">
                  A Real Story
                </div>
                <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">
                  The Human at the Center
                </h2>
              </FadeIn>

              <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
                <FadeIn delay={0.1}>
                  <p>
                    <strong className="text-foreground">Meet Margaret.</strong> A
                    retired teacher who lost her husband. Quietly, her social circle
                    shrank. Wisera's AI detects this subtle shift — predicting increasing
                    loneliness risk before she even feels it herself.
                  </p>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <p>
                    The system identifies{" "}
                    <strong className="text-foreground">Alex</strong>, age 10. He
                    struggles with reading. His parents work long hours — but he loves
                    science and storytelling.
                  </p>
                </FadeIn>
                <FadeIn delay={0.3}>
                  <p>
                    Wisera's agents calculate a 97% compatibility score. A connection is
                    suggested. Margaret begins helping Alex weekly.
                  </p>
                </FadeIn>
                <FadeIn delay={0.4}>
                  <div
                    className="p-7 rounded-2xl mt-2"
                    style={{
                      background: "hsla(var(--card)/1)",
                      border: "1px solid hsla(var(--card-border)/1)",
                    }}
                  >
                    <p className="font-serif text-xl text-foreground italic mb-3">
                      "Alex's academic confidence soared. Margaret found her purpose
                      again."
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Wisera didn't replace humans. It empowered them to find each
                      other.
                    </p>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── LIVING HUMAN GRAPH ── */}
      <section
        id="graph"
        className="py-32 relative overflow-hidden"
        style={{
          background: "hsla(var(--card)/0.3)",
          borderTop: "1px solid hsla(var(--border)/1)",
          borderBottom: "1px solid hsla(var(--border)/1)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center max-w-3xl mx-auto mb-20">
            <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">
              The Foundation
            </div>
            <h2 className="text-3xl md:text-5xl font-serif mb-6">
              The Living Human Graph
            </h2>
            <p className="text-lg text-muted-foreground">
              Instead of static profiles, Wisera continuously builds a secure,
              privacy-first map of what makes each person uniquely human.
            </p>
          </FadeIn>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              "Personal Goals",
              "Interests",
              "Communication Styles",
              "Emotional Patterns",
              "Learning Needs",
              "Schedules",
              "Cognitive Preferences",
              "Family Dynamics",
              "Life Experiences",
            ].map((node, i) => (
              <FadeIn key={node} delay={i * 0.07}>
                <motion.div
                  whileHover={{ scale: 1.03, borderColor: "hsla(var(--primary)/0.4)" }}
                  className="p-6 rounded-2xl flex items-center justify-center text-center cursor-default transition-colors duration-200"
                  style={{
                    background: "hsla(var(--background)/0.6)",
                    border: "1px solid hsla(var(--border)/1)",
                    backdropFilter: "blur(8px)",
                  }}
                >
                  <span className="font-medium text-sm text-foreground/80">{node}</span>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── AGENTS ── */}
      <section id="agents" className="py-32">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="mb-16 max-w-2xl">
            <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">
              Intelligence
            </div>
            <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">
              Multi-Agent Architecture
            </h2>
            <p className="text-lg text-muted-foreground">
              Five specialized AI agents work in concert to ensure every connection is
              safe, meaningful, and lasting.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: HeartHandshake,
                title: "Compatibility Agent",
                number: "01",
                desc: "Optimizes for personality fit, energy levels, teaching style, and emotional compatibility.",
              },
              {
                icon: ShieldCheck,
                title: "Safety & Trust Agent",
                number: "02",
                desc: "Monitors identity verification, background checks, anomaly detection, and behavioral risk signals.",
              },
              {
                icon: BrainCircuit,
                title: "Predictive Support Agent",
                number: "03",
                desc: "Forecasts loneliness risk, emotional disengagement, learning gaps, and future support needs.",
              },
              {
                icon: Network,
                title: "Memory Graph Agent",
                number: "04",
                desc: "Builds dynamic relationship maps, preserves shared experiences, and evolves user context over time.",
              },
              {
                icon: GitMerge,
                title: "Scenario Simulation Agent",
                number: "05",
                desc: "Simulates potential outcomes, engagement success probability, and relationship sustainability scores.",
              },
            ].map((agent, i) => (
              <FadeIn key={agent.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="p-8 rounded-3xl h-full transition-shadow duration-300"
                  style={{
                    background: "hsla(var(--card)/1)",
                    border: "1px solid hsla(var(--card-border)/1)",
                  }}
                >
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center text-primary"
                      style={{ background: "hsla(var(--primary)/0.12)" }}
                    >
                      <agent.icon size={22} />
                    </div>
                    <span
                      className="text-xs font-mono font-semibold"
                      style={{ color: "hsla(var(--primary)/0.5)" }}
                    >
                      {agent.number}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-medium mb-3">{agent.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {agent.desc}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRINCIPLES ── */}
      <section
        className="py-32"
        style={{
          background: "hsla(var(--card)/0.3)",
          borderTop: "1px solid hsla(var(--border)/1)",
          borderBottom: "1px solid hsla(var(--border)/1)",
        }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">
              Our Commitment
            </div>
            <h2 className="text-3xl md:text-5xl font-serif mb-4">
              Human-Centered Principles
            </h2>
            <p className="text-muted-foreground text-lg">
              Technology that respects humanity — always.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                title: "AI augments humans, never replaces them",
                detail:
                  "Every Wisera recommendation empowers people to decide and act — the AI surfaces opportunities, humans choose.",
              },
              {
                title: "Privacy-first architecture",
                detail:
                  "Data is processed with local-first principles. Your human graph belongs to you.",
              },
              {
                title: "Explainable recommendations",
                detail:
                  "You always know why a match was suggested. No black boxes, ever.",
              },
              {
                title: "Human approval for all matches",
                detail:
                  "No connection happens without informed, enthusiastic consent from both parties.",
              },
              {
                title: "Transparent trust scoring",
                detail:
                  "Safety scores are visible, auditable, and updated continuously as relationships evolve.",
              },
              {
                title: "Local-first data processing",
                detail:
                  "Sensitive context is processed on-device wherever possible, minimizing exposure.",
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div
                  className="p-6 rounded-2xl flex gap-4"
                  style={{
                    background: "hsla(var(--background)/0.8)",
                    border: "1px solid hsla(var(--border)/1)",
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full mt-2 flex-shrink-0"
                    style={{ background: "hsl(var(--primary))" }}
                  />
                  <div>
                    <div className="font-medium mb-1">{item.title}</div>
                    <div className="text-sm text-muted-foreground leading-relaxed">
                      {item.detail}
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACT + CTA ── */}
      <section id="impact" className="py-32 relative overflow-hidden">
        <HeroOrb
          className="w-[800px] h-[800px] opacity-10 -bottom-40 left-1/2 -translate-x-1/2"
          style={{ background: "hsl(var(--primary))" }}
        />

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">
              The Vision
            </div>
            <h2 className="text-4xl md:text-6xl font-serif mb-12 leading-tight">
              The Impact We're Building
            </h2>
          </FadeIn>

          <FadeIn delay={0.2} className="flex flex-wrap justify-center gap-3 mb-20">
            {[
              "Reduce Loneliness",
              "Preserve Intergenerational Wisdom",
              "Support Childcare",
              "Improve Education",
              "Enhance Mental Wellbeing",
              "Strengthen Communities",
            ].map((impact) => (
              <span
                key={impact}
                className="px-5 py-2 rounded-full text-sm md:text-base font-medium"
                style={{
                  background: "hsla(var(--primary)/0.08)",
                  border: "1px solid hsla(var(--primary)/0.25)",
                  color: "hsl(var(--primary))",
                }}
              >
                {impact}
              </span>
            ))}
          </FadeIn>

          {/* Waitlist CTA */}
          <FadeIn delay={0.4}>
            <div
              id="join"
              className="relative p-10 md:p-16 rounded-[2.5rem] overflow-hidden"
              style={{
                background: "hsla(var(--card)/1)",
                border: "1px solid hsla(var(--card-border)/1)",
                boxShadow: "0 40px 100px hsla(var(--primary)/0.1)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background:
                    "linear-gradient(to right, transparent, hsl(var(--primary)), transparent)",
                  opacity: 0.5,
                }}
              />
              <h3 className="text-2xl md:text-3xl font-serif mb-3">
                Be part of the connection.
              </h3>
              <p className="text-muted-foreground mb-2 max-w-lg mx-auto">
                Join the Wisera waitlist for early access. We're rolling out carefully
                to ensure safety and quality for every member.
              </p>
              <WaitlistForm />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        className="py-10"
        style={{ borderTop: "1px solid hsla(var(--border)/1)" }}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="font-serif text-xl font-semibold text-primary">Wisera</div>
          <p>© {new Date().getFullYear()} Wisera. Human-Centered AI.</p>
          <p className="italic opacity-60">
            "Predicting connection before people feel alone."
          </p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/" component={LandingPage} />
            <Route component={NotFound} />
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

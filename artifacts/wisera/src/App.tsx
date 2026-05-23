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
  MapPin,
  Globe,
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
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10"
      style={{ background: "hsla(var(--background)/0.92)", backdropFilter: "blur(20px)" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Prominent Wisera wordmark */}
        <a href="#" className="flex items-center gap-2 group">
          <span
            className="font-serif text-3xl font-semibold tracking-tight"
            style={{
              color: "hsl(var(--primary))",
              textShadow: "0 0 32px hsla(var(--primary)/0.5)",
            }}
          >
            Wisera
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#join"
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-semibold transition-all duration-200 hover:opacity-90"
            style={{ boxShadow: "0 0 28px hsla(var(--primary)/0.4)" }}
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
            className="md:hidden overflow-hidden border-b border-white/10"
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
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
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

function Orb({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      style={style}
    />
  );
}

/* ─── Simple world-map SVG path (simplified continents) ─── */
function MapVisual() {
  const dots = [
    { cx: 22, cy: 38 }, { cx: 35, cy: 32 }, { cx: 50, cy: 30 },
    { cx: 62, cy: 26 }, { cx: 72, cy: 34 }, { cx: 80, cy: 44 },
    { cx: 28, cy: 52 }, { cx: 44, cy: 58 }, { cx: 55, cy: 48 },
    { cx: 65, cy: 55 }, { cx: 18, cy: 65 }, { cx: 38, cy: 70 },
  ];
  const lines = [
    [0, 2], [1, 3], [2, 4], [3, 5], [6, 8], [7, 9], [8, 10], [9, 11],
    [0, 6], [2, 8], [4, 9], [5, 11],
  ];
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4">
      <svg viewBox="0 0 100 80" className="w-full h-full opacity-80">
        {/* Connection lines */}
        {lines.map(([a, b], i) => (
          <motion.line
            key={i}
            x1={dots[a].cx}
            y1={dots[a].cy}
            x2={dots[b].cx}
            y2={dots[b].cy}
            stroke="hsla(var(--primary)/0.35)"
            strokeWidth="0.5"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: i * 0.08 }}
          />
        ))}
        {/* Nodes */}
        {dots.map((d, i) => (
          <motion.circle
            key={i}
            cx={d.cx}
            cy={d.cy}
            r="2.5"
            fill="hsl(var(--primary))"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.06 }}
          />
        ))}
        {/* Pulse rings on 3 nodes */}
        {[0, 5, 9].map((idx, i) => (
          <motion.circle
            key={`pulse-${idx}`}
            cx={dots[idx].cx}
            cy={dots[idx].cy}
            r={2.5}
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="0.8"
            style={{ originX: `${dots[idx].cx}px`, originY: `${dots[idx].cy}px` }}
            animate={{ scale: [1, 2.8, 1], opacity: [0.7, 0, 0.7] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.8 }}
          />
        ))}
      </svg>
    </div>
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
        <Orb
          className="w-[700px] h-[700px] -top-40 -left-40 opacity-25"
          style={{ background: "hsl(214 80% 55%)" }}
        />
        <Orb
          className="w-[500px] h-[500px] top-20 right-0 opacity-15"
          style={{ background: "hsl(var(--primary))" }}
        />
        <Orb
          className="w-[400px] h-[400px] bottom-0 left-1/3 opacity-20"
          style={{ background: "hsl(214 70% 40%)" }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Large prominent Wisera display */}
          <FadeIn>
            <div
              className="font-serif text-6xl md:text-8xl font-semibold mb-6 tracking-tight"
              style={{
                color: "hsl(var(--primary))",
                textShadow: "0 0 60px hsla(var(--primary)/0.45)",
              }}
            >
              Wisera
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-primary text-sm font-medium mb-8"
              style={{
                background: "hsla(var(--primary)/0.12)",
                border: "1px solid hsla(var(--primary)/0.3)",
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Predicting connection before people feel alone
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.08] mb-8 tracking-tight">
              Powering the Future of
              <br />
              <span className="text-muted-foreground">Intergenerational Connection</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.35}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              A proactive social intelligence platform that predicts and fosters
              meaningful relationships between generations — before connection breaks down.
            </p>
          </FadeIn>

          <FadeIn delay={0.5}>
            <WaitlistForm />
          </FadeIn>

          <FadeIn delay={0.65}>
            <p className="mt-4 text-xs text-muted-foreground opacity-60">
              Privacy-first. Human-approved. Built with care.
            </p>
          </FadeIn>
        </div>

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
                sub: "Millions of kids grow up without guidance from experienced adults in their communities.",
              },
              {
                stat: "Priceless",
                label: "intergenerational wisdom at risk of being lost",
                sub: "Retirees hold decades of knowledge with nowhere to share it meaningfully.",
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
      <section id="story" className="py-32 relative overflow-hidden">
        <Orb
          className="w-[600px] h-[600px] top-0 right-0 opacity-10"
          style={{ background: "hsl(214 80% 55%)" }}
        />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Photo */}
            <FadeIn>
              <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3]">
                <img
                  src="/story-photo.png"
                  alt="Grandmother reading with grandchild"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: "linear-gradient(to top, hsl(var(--background)) 0%, transparent 50%)",
                  }}
                />
                {/* Compatibility badge overlaid on photo */}
                <div
                  className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl backdrop-blur-md flex items-center gap-4"
                  style={{
                    background: "hsla(var(--background)/0.85)",
                    border: "1px solid hsla(var(--primary)/0.4)",
                  }}
                >
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground mb-1">Wisera Match: Margaret & Alex</div>
                    <div className="w-full rounded-full h-2 overflow-hidden" style={{ background: "hsla(var(--primary)/0.2)" }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: "hsl(var(--primary))" }}
                        initial={{ width: "0%" }}
                        whileInView={{ width: "97%" }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                  <div
                    className="text-2xl font-serif font-bold flex-shrink-0"
                    style={{ color: "hsl(var(--primary))", textShadow: "0 0 20px hsla(var(--primary)/0.5)" }}
                  >
                    97%
                  </div>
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
                    <strong className="text-foreground">Meet Margaret.</strong> A retired
                    teacher who lost her husband. Quietly, her social circle shrank. Wisera's
                    AI detects this subtle shift — predicting increasing loneliness risk before
                    she even feels it herself.
                  </p>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <p>
                    The system identifies{" "}
                    <strong className="text-foreground">Alex</strong>, age 10. He struggles
                    with reading. His parents work long hours — but he loves science and
                    storytelling.
                  </p>
                </FadeIn>
                <FadeIn delay={0.3}>
                  <p>
                    Five AI agents calculate a compatibility score. A connection is suggested.
                    Margaret begins helping Alex weekly.
                  </p>
                </FadeIn>

                {/* Prominent compatibility score card */}
                <FadeIn delay={0.35}>
                  <div
                    className="rounded-2xl p-6 flex items-center gap-6"
                    style={{
                      background: "hsla(var(--primary)/0.08)",
                      border: "1px solid hsla(var(--primary)/0.3)",
                    }}
                  >
                    <div className="flex-shrink-0 text-center">
                      <div
                        className="text-5xl font-serif font-bold"
                        style={{ color: "hsl(var(--primary))", textShadow: "0 0 24px hsla(var(--primary)/0.5)" }}
                      >
                        97%
                      </div>
                      <div className="text-xs text-muted-foreground mt-1 font-medium uppercase tracking-wider">
                        Compatibility
                      </div>
                    </div>
                    <div className="flex-1 space-y-2">
                      {[
                        { label: "Personality Fit", pct: 99 },
                        { label: "Teaching Style", pct: 96 },
                        { label: "Shared Interests", pct: 94 },
                      ].map((bar) => (
                        <div key={bar.label}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-muted-foreground">{bar.label}</span>
                            <span className="text-primary font-semibold">{bar.pct}%</span>
                          </div>
                          <div className="w-full rounded-full h-1.5" style={{ background: "hsla(var(--primary)/0.15)" }}>
                            <motion.div
                              className="h-full rounded-full"
                              style={{ background: "hsl(var(--primary))" }}
                              initial={{ width: "0%" }}
                              whileInView={{ width: `${bar.pct}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>

                <FadeIn delay={0.45}>
                  <div
                    className="p-6 rounded-2xl"
                    style={{
                      background: "hsla(var(--card)/1)",
                      border: "1px solid hsla(var(--card-border)/1)",
                    }}
                  >
                    <p className="font-serif text-xl text-foreground italic mb-2">
                      "Alex's academic confidence soared. Margaret found her purpose again."
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Wisera didn't replace humans. It empowered them to find each other.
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
          background: "hsla(var(--card)/0.4)",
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

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Map card — full height on left */}
            <FadeIn className="lg:row-span-2">
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="h-full min-h-[280px] rounded-3xl overflow-hidden flex flex-col"
                style={{
                  background: "linear-gradient(135deg, hsla(var(--primary)/0.12), hsla(214 80% 55% / 0.08))",
                  border: "1px solid hsla(var(--primary)/0.3)",
                }}
              >
                <div className="p-5 border-b" style={{ borderColor: "hsla(var(--primary)/0.2)" }}>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-primary" />
                    <span className="font-semibold text-sm text-primary uppercase tracking-widest">Location</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Geographic proximity and community context
                  </p>
                </div>
                <div className="flex-1 relative">
                  <MapVisual />
                </div>
              </motion.div>
            </FadeIn>

            {/* Language card — spans 2 cols */}
            <FadeIn delay={0.08} className="lg:col-span-2">
              <motion.div
                whileHover={{ scale: 1.01 }}
                className="p-6 rounded-3xl flex items-start gap-4"
                style={{
                  background: "linear-gradient(135deg, hsla(214 80% 55% / 0.12), hsla(var(--primary)/0.06))",
                  border: "1px solid hsla(214 80% 55% / 0.3)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "hsla(214 80% 55% / 0.2)" }}
                >
                  <Globe size={18} style={{ color: "hsl(214 80% 75%)" }} />
                </div>
                <div className="flex-1">
                  <div className="font-semibold mb-1" style={{ color: "hsl(214 80% 80%)" }}>
                    Language
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">
                    Native tongue, fluency levels, and cultural communication nuances
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["English", "Mandarin", "Spanish", "Japanese", "French", "+40 more"].map((lang) => (
                      <span
                        key={lang}
                        className="px-2.5 py-1 rounded-full text-xs font-medium"
                        style={{
                          background: "hsla(214 80% 55% / 0.15)",
                          border: "1px solid hsla(214 80% 55% / 0.3)",
                          color: "hsl(214 80% 80%)",
                        }}
                      >
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </FadeIn>

            {/* Remaining graph nodes */}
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
              <FadeIn key={node} delay={0.15 + i * 0.06}>
                <motion.div
                  whileHover={{ scale: 1.03, borderColor: "hsla(var(--primary)/0.4)" }}
                  className="p-5 rounded-2xl flex items-center justify-center text-center cursor-default transition-colors duration-200 min-h-[72px]"
                  style={{
                    background: "hsla(var(--background)/0.7)",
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
                      style={{ background: "hsla(var(--primary)/0.14)" }}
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
                  <p className="text-sm text-muted-foreground leading-relaxed">{agent.desc}</p>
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
          background: "hsla(var(--card)/0.4)",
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
                detail: "Every Wisera recommendation empowers people to decide and act — the AI surfaces opportunities, humans choose.",
              },
              {
                title: "Privacy-first architecture",
                detail: "Data is processed with local-first principles. Your human graph belongs to you.",
              },
              {
                title: "Explainable recommendations",
                detail: "You always know why a match was suggested. No black boxes, ever.",
              },
              {
                title: "Human approval for all matches",
                detail: "No connection happens without informed, enthusiastic consent from both parties.",
              },
              {
                title: "Transparent trust scoring",
                detail: "Safety scores are visible, auditable, and updated continuously as relationships evolve.",
              },
              {
                title: "Local-first data processing",
                detail: "Sensitive context is processed on-device wherever possible, minimizing exposure.",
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
                    <div className="text-sm text-muted-foreground leading-relaxed">{item.detail}</div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── IMPACT + CTA ── */}
      <section id="impact" className="py-32 relative overflow-hidden">
        <Orb
          className="w-[800px] h-[800px] -bottom-40 left-1/2 -translate-x-1/2 opacity-15"
          style={{ background: "hsl(214 80% 55%)" }}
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
                  background: "hsla(var(--primary)/0.1)",
                  border: "1px solid hsla(var(--primary)/0.3)",
                  color: "hsl(var(--primary))",
                }}
              >
                {impact}
              </span>
            ))}
          </FadeIn>

          <FadeIn delay={0.4}>
            <div
              id="join"
              className="relative p-10 md:p-16 rounded-[2.5rem] overflow-hidden"
              style={{
                background: "hsla(var(--card)/1)",
                border: "1px solid hsla(var(--card-border)/1)",
                boxShadow: "0 40px 100px hsla(214 80% 55% / 0.15)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{
                  background: "linear-gradient(to right, transparent, hsl(var(--primary)), transparent)",
                  opacity: 0.6,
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
          <div
            className="font-serif text-2xl font-semibold"
            style={{ color: "hsl(var(--primary))", textShadow: "0 0 20px hsla(var(--primary)/0.4)" }}
          >
            Wisera
          </div>
          <p>© {new Date().getFullYear()} Wisera. Human-Centered AI.</p>
          <p className="italic opacity-60">"Predicting connection before people feel alone."</p>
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

import { useState, useEffect, useRef } from "react";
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
  Menu,
  X,
  MapPin,
  Globe,
  Star,
  Mic,
  MicOff,
  ChevronRight,
  Eye,
  EyeOff,
  BookOpen,
  Users,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

/* ─── Helpers ─── */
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
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

function Orb({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
      style={style}
    />
  );
}

/* ─── Map Visual ─── */
function MapVisual() {
  const dots = [
    { cx: 22, cy: 38 }, { cx: 35, cy: 32 }, { cx: 50, cy: 30 },
    { cx: 62, cy: 26 }, { cx: 72, cy: 34 }, { cx: 80, cy: 44 },
    { cx: 28, cy: 52 }, { cx: 44, cy: 58 }, { cx: 55, cy: 48 },
    { cx: 65, cy: 55 }, { cx: 18, cy: 65 }, { cx: 38, cy: 70 },
  ];
  const lines = [
    [0, 2], [1, 3], [2, 4], [3, 5], [6, 8], [7, 9],
    [0, 6], [2, 8], [4, 9], [5, 11],
  ];
  return (
    <div className="relative w-full h-full flex items-center justify-center p-4">
      <svg viewBox="0 0 100 80" className="w-full h-full opacity-80">
        {lines.map(([a, b], i) => (
          <motion.line key={i} x1={dots[a].cx} y1={dots[a].cy} x2={dots[b].cx} y2={dots[b].cy}
            stroke="hsla(var(--primary)/0.35)" strokeWidth="0.5"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: i * 0.09 }}
          />
        ))}
        {dots.map((d, i) => (
          <motion.circle key={i} cx={d.cx} cy={d.cy} r="2.5" fill="hsl(var(--primary))"
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.5 + i * 0.06 }}
          />
        ))}
        {[0, 5, 9].map((idx, i) => (
          <motion.circle key={`p-${idx}`} cx={dots[idx].cx} cy={dots[idx].cy} r={2.5}
            fill="none" stroke="hsl(var(--primary))" strokeWidth="0.8"
            style={{ originX: `${dots[idx].cx}px`, originY: `${dots[idx].cy}px` }}
            animate={{ scale: [1, 2.8, 1], opacity: [0.7, 0, 0.7] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.8 }}
          />
        ))}
      </svg>
    </div>
  );
}

/* ─── Stars ─── */
function Stars({ n = 5 }: { n?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: n }).map((_, i) => (
        <Star key={i} size={14} fill="hsl(var(--primary))" stroke="none" />
      ))}
    </div>
  );
}

/* ─── Login Modal ─── */
function LoginModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [mode, setMode] = useState<"login" | "forgot">("login");
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    toast({ title: "Welcome back to Wisera.", description: "Signing you in…" });
    onClose();
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    setForgotSent(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ background: "hsla(var(--background)/0.85)", backdropFilter: "blur(12px)" }}
            onClick={onClose}
          />
          <motion.div
            className="relative w-full max-w-md rounded-3xl p-8 z-10"
            style={{
              background: "hsl(var(--card))",
              border: "1px solid hsla(var(--card-border)/1)",
              boxShadow: "0 40px 100px hsla(214 80% 20% / 0.5)",
            }}
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <button onClick={onClose} className="absolute top-5 right-5 text-muted-foreground hover:text-foreground transition-colors">
              <X size={20} />
            </button>

            <div className="text-center mb-8">
              <div className="font-serif text-3xl font-semibold text-primary mb-1" style={{ textShadow: "0 0 24px hsla(var(--primary)/0.4)" }}>
                Wisera
              </div>
              <h2 className="text-xl font-serif font-medium">
                {mode === "login" ? "Welcome back" : "Reset your password"}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {mode === "login" ? "Sign in to your Wisera account" : "We'll send a reset link to your email"}
              </p>
            </div>

            {mode === "login" ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Email address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    data-testid="input-login-email"
                    className="w-full rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2"
                    style={{
                      background: "hsla(var(--background)/0.8)",
                      border: "1px solid hsla(var(--border)/1)",
                      focusRingColor: "hsl(var(--primary))",
                    }}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Password</label>
                  <div className="relative">
                    <input
                      type={showPw ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      data-testid="input-login-password"
                      className="w-full rounded-xl px-4 py-3 pr-12 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2"
                      style={{
                        background: "hsla(var(--background)/0.8)",
                        border: "1px solid hsla(var(--border)/1)",
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw(!showPw)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setMode("forgot")}
                    className="text-sm text-primary hover:opacity-80 transition-opacity"
                    data-testid="link-forgot-password"
                  >
                    Forgot password?
                  </button>
                </div>
                <button
                  type="submit"
                  data-testid="button-sign-in"
                  className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold transition-all hover:opacity-90"
                  style={{ boxShadow: "0 0 24px hsla(var(--primary)/0.35)" }}
                >
                  Sign In
                </button>
                <p className="text-center text-sm text-muted-foreground pt-1">
                  New to Wisera?{" "}
                  <a href="#profiles" onClick={onClose} className="text-primary hover:opacity-80 transition-opacity">
                    Request access
                  </a>
                </p>
              </form>
            ) : (
              <div>
                {!forgotSent ? (
                  <form onSubmit={handleForgot} className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-muted-foreground mb-1.5 block">Email address</label>
                      <input
                        type="email"
                        value={forgotEmail}
                        onChange={(e) => setForgotEmail(e.target.value)}
                        placeholder="you@example.com"
                        data-testid="input-forgot-email"
                        className="w-full rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none"
                        style={{
                          background: "hsla(var(--background)/0.8)",
                          border: "1px solid hsla(var(--border)/1)",
                        }}
                      />
                    </div>
                    <button
                      type="submit"
                      data-testid="button-send-reset"
                      className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground font-semibold transition-all hover:opacity-90"
                    >
                      Send Reset Link
                    </button>
                    <button type="button" onClick={() => setMode("login")} className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors text-center pt-1">
                      Back to sign in
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-4">
                    <CheckCircle size={40} className="mx-auto mb-4 text-primary" />
                    <h3 className="font-medium mb-2">Check your inbox</h3>
                    <p className="text-sm text-muted-foreground mb-6">
                      We've sent a password reset link to <strong>{forgotEmail}</strong>
                    </p>
                    <button
                      onClick={() => { setMode("login"); setForgotSent(false); setForgotEmail(""); }}
                      className="text-sm text-primary hover:opacity-80 transition-opacity"
                    >
                      Back to sign in
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Voice Profile Modal ─── */
const voiceQuestions = [
  "Tell me a little about yourself and your background.",
  "What kind of wisdom, skills, or stories would you like to share with others?",
  "What kind of person would you most enjoy connecting with?",
  "What languages do you speak?",
  "What days or times work best for you?",
  "Would you prefer phone, video, or in-person conversations?",
];

function VoiceProfileModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(voiceQuestions.length).fill(""));
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [phase, setPhase] = useState<"questions" | "summary" | "done">("questions");
  const [summary, setSummary] = useState("");
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const { toast } = useToast();

  const SpeechRecognitionClass =
    (typeof window !== "undefined" && (window.SpeechRecognition || (window as unknown as { webkitSpeechRecognition?: typeof SpeechRecognition }).webkitSpeechRecognition)) || null;

  const supported = !!SpeechRecognitionClass;

  const startListening = () => {
    if (!SpeechRecognitionClass) return;
    const rec = new SpeechRecognitionClass();
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (e: SpeechRecognitionEvent) => {
      const t = Array.from(e.results).map((r) => r[0].transcript).join("");
      setTranscript(t);
    };
    rec.start();
    recognitionRef.current = rec;
    setListening(true);
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setListening(false);
  };

  const saveAnswer = () => {
    const text = transcript || answers[step];
    const updated = [...answers];
    updated[step] = text;
    setAnswers(updated);
    setTranscript("");
    if (step < voiceQuestions.length - 1) {
      setStep(step + 1);
    } else {
      buildSummary(updated);
    }
  };

  const buildSummary = (ans: string[]) => {
    const filled = ans.filter(Boolean);
    if (filled.length === 0) {
      setSummary("Hi, I'm looking to connect and share meaningful conversations with others in my community.");
    } else {
      setSummary(
        `${ans[0] || "I'm an experienced individual"} who ${ans[1] ? "loves to share " + ans[1].toLowerCase() : "enjoys sharing life wisdom"}. ` +
        `${ans[2] ? "I'd love to connect with " + ans[2].toLowerCase() + "." : ""} ` +
        `${ans[3] ? "I speak " + ans[3] + "." : ""} ` +
        `${ans[4] ? "I'm available " + ans[4].toLowerCase() + "." : ""} ` +
        `${ans[5] ? "I prefer " + ans[5].toLowerCase() + " conversations." : ""}`
      );
    }
    setPhase("summary");
  };

  const handleSave = () => {
    toast({ title: "Profile saved!", description: "Your Wisera profile has been created." });
    setPhase("done");
    setTimeout(() => {
      onClose();
      setPhase("questions");
      setStep(0);
      setAnswers(Array(voiceQuestions.length).fill(""));
      setSummary("");
    }, 1800);
  };

  useEffect(() => {
    if (!open) {
      stopListening();
      setPhase("questions");
      setStep(0);
      setAnswers(Array(voiceQuestions.length).fill(""));
      setTranscript("");
      setSummary("");
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ background: "hsla(var(--background)/0.85)", backdropFilter: "blur(12px)" }}
            onClick={onClose}
          />
          <motion.div
            className="relative w-full max-w-lg rounded-3xl p-8 z-10"
            style={{
              background: "hsl(var(--card))",
              border: "1px solid hsla(var(--card-border)/1)",
              boxShadow: "0 40px 100px hsla(214 80% 20% / 0.5)",
            }}
            initial={{ scale: 0.95, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 20, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <button onClick={onClose} className="absolute top-5 right-5 text-muted-foreground hover:text-foreground">
              <X size={20} />
            </button>

            {phase === "questions" && (
              <>
                <div className="mb-6">
                  <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-2">
                    AI Voice Guide — Question {step + 1} of {voiceQuestions.length}
                  </div>
                  <div className="w-full rounded-full h-1 mb-5" style={{ background: "hsla(var(--primary)/0.15)" }}>
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: "hsl(var(--primary))" }}
                      animate={{ width: `${((step + 1) / voiceQuestions.length) * 100}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                  <h3 className="text-xl font-serif font-medium leading-snug">
                    {voiceQuestions[step]}
                  </h3>
                </div>

                {!supported && (
                  <div className="flex items-center gap-2 p-3 rounded-xl mb-4 text-sm"
                    style={{ background: "hsla(35 80% 55% / 0.1)", border: "1px solid hsla(35 80% 55% / 0.3)", color: "hsl(35 80% 70%)" }}>
                    <AlertCircle size={16} />
                    Voice input isn't supported in this browser. Type your answer below.
                  </div>
                )}

                <textarea
                  rows={4}
                  value={transcript || answers[step]}
                  onChange={(e) => {
                    const updated = [...answers];
                    updated[step] = e.target.value;
                    setAnswers(updated);
                  }}
                  placeholder="Speak or type your answer here…"
                  className="w-full rounded-2xl px-4 py-3 text-foreground placeholder:text-muted-foreground focus:outline-none resize-none mb-4 text-sm leading-relaxed"
                  style={{
                    background: "hsla(var(--background)/0.8)",
                    border: "1px solid hsla(var(--border)/1)",
                  }}
                />

                <div className="flex items-center gap-3">
                  {supported && (
                    <button
                      onClick={listening ? stopListening : startListening}
                      data-testid="button-voice-mic"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
                      style={
                        listening
                          ? { background: "hsla(0 80% 55% / 0.2)", border: "1px solid hsla(0 80% 55% / 0.5)", color: "hsl(0 80% 70%)" }
                          : { background: "hsla(var(--primary)/0.12)", border: "1px solid hsla(var(--primary)/0.3)", color: "hsl(var(--primary))" }
                      }
                    >
                      {listening ? <><MicOff size={16} /> Stop</> : <><Mic size={16} /> Speak</>}
                    </button>
                  )}
                  <button
                    onClick={saveAnswer}
                    data-testid="button-voice-next"
                    className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm transition-all hover:opacity-90 flex items-center justify-center gap-2"
                  >
                    {step < voiceQuestions.length - 1 ? <><ChevronRight size={16} /> Next Question</> : <><CheckCircle size={16} /> Build My Profile</>}
                  </button>
                </div>
              </>
            )}

            {phase === "summary" && (
              <>
                <div className="mb-6">
                  <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-2">Your AI-Generated Profile</div>
                  <h3 className="text-xl font-serif font-medium">Review your profile</h3>
                  <p className="text-sm text-muted-foreground mt-1">Edit anything before saving.</p>
                </div>
                <textarea
                  rows={6}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="w-full rounded-2xl px-4 py-3 text-foreground focus:outline-none resize-none mb-4 text-sm leading-relaxed"
                  style={{
                    background: "hsla(var(--background)/0.8)",
                    border: "1px solid hsla(var(--primary)/0.3)",
                  }}
                />
                <div className="flex gap-3">
                  <button onClick={() => { setPhase("questions"); setStep(0); }} className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all"
                    style={{ background: "hsla(var(--background)/0.8)", border: "1px solid hsla(var(--border)/1)" }}>
                    Start Over
                  </button>
                  <button onClick={handleSave} data-testid="button-save-profile" className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-sm transition-all hover:opacity-90">
                    Save Profile
                  </button>
                </div>
              </>
            )}

            {phase === "done" && (
              <div className="text-center py-8">
                <CheckCircle size={48} className="mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-serif mb-2">Profile Created</h3>
                <p className="text-sm text-muted-foreground">Welcome to the Wisera community.</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ─── Navigation ─── */
function Navigation({ onLogin }: { onLogin: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    { label: "The Story", href: "#story" },
    { label: "Profiles", href: "#profiles" },
    { label: "Wisdom Network", href: "#graph" },
    { label: "Impact", href: "#impact" },
  ];
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/10"
      style={{ background: "hsla(var(--background)/0.92)", backdropFilter: "blur(20px)" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="font-serif text-3xl font-semibold tracking-tight"
          style={{ color: "hsl(var(--primary))", textShadow: "0 0 32px hsla(var(--primary)/0.5)" }}>
          Wisera
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-muted-foreground hover:text-foreground transition-colors duration-200">
              {link.label}
            </a>
          ))}
          <button
            onClick={onLogin}
            data-testid="button-login"
            className="bg-primary text-primary-foreground px-6 py-2.5 rounded-full font-semibold transition-all duration-200 hover:opacity-90"
            style={{ boxShadow: "0 0 28px hsla(var(--primary)/0.4)" }}
          >
            Log In
          </button>
        </div>
        <button className="md:hidden text-foreground" onClick={() => setIsOpen(!isOpen)} data-testid="button-mobile-menu">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden border-b border-white/10"
            style={{ background: "hsl(var(--background))" }}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {links.map((link) => (
                <a key={link.href} href={link.href} className="text-lg text-muted-foreground" onClick={() => setIsOpen(false)}>
                  {link.label}
                </a>
              ))}
              <button onClick={() => { onLogin(); setIsOpen(false); }} className="text-left text-lg text-primary font-semibold">
                Log In
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

/* ─── Review Card ─── */
function ReviewCard({ name, relationship, date, text, initials }: {
  name: string; relationship: string; date: string; text: string; initials: string;
}) {
  return (
    <div className="p-6 rounded-3xl flex flex-col gap-4 h-full"
      style={{ background: "hsla(var(--card)/1)", border: "1px solid hsla(var(--card-border)/1)" }}>
      <Stars />
      <p className="text-sm leading-relaxed text-foreground/85 flex-1 italic">"{text}"</p>
      <div className="flex items-center gap-3 pt-2" style={{ borderTop: "1px solid hsla(var(--border)/1)" }}>
        <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-primary-foreground"
          style={{ background: "hsl(var(--primary))" }}>
          {initials}
        </div>
        <div>
          <div className="font-medium text-sm">{name}</div>
          <div className="text-xs text-muted-foreground">{relationship} · {date}</div>
        </div>
      </div>
    </div>
  );
}

/* ─── Landing Page ─── */
function LandingPage({ onLogin, onVoice }: { onLogin: () => void; onVoice: () => void }) {
  return (
    <div className="min-h-screen bg-background overflow-x-hidden text-foreground" style={{ WebkitFontSmoothing: "antialiased" }}>

      {/* ── HERO ── */}
      <section className="relative min-h-[100dvh] flex items-center justify-center pt-24 overflow-hidden">
        <Orb className="w-[700px] h-[700px] -top-40 -left-40 opacity-25" style={{ background: "hsl(214 80% 55%)" }} />
        <Orb className="w-[500px] h-[500px] top-20 right-0 opacity-15" style={{ background: "hsl(var(--primary))" }} />
        <Orb className="w-[400px] h-[400px] bottom-0 left-1/3 opacity-20" style={{ background: "hsl(214 70% 40%)" }} />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <FadeIn>
            <div className="font-serif text-7xl md:text-9xl font-semibold mb-5 tracking-tight"
              style={{ color: "hsl(var(--primary))", textShadow: "0 0 80px hsla(var(--primary)/0.5)" }}>
              Wisera
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-primary text-sm font-medium mb-8"
              style={{ background: "hsla(var(--primary)/0.12)", border: "1px solid hsla(var(--primary)/0.3)" }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
              </span>
              Predicting connection before people feel alone
            </div>
          </FadeIn>
          <FadeIn delay={0.2}>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-medium leading-[1.08] mb-8 tracking-tight">
              Powering the Future of<br />
              <span className="text-muted-foreground">Intergenerational Connection</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.35}>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
              A trusted wisdom network where older adults share life experience and younger generations receive guidance, stories, mentorship, and human connection.
            </p>
          </FadeIn>
          <FadeIn delay={0.5}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={onLogin} data-testid="button-hero-login"
                className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg transition-all hover:opacity-90"
                style={{ boxShadow: "0 0 36px hsla(var(--primary)/0.45)" }}>
                Log In to Wisera
              </button>
              <button onClick={onVoice} data-testid="button-hero-voice"
                className="px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center gap-2 hover:opacity-90"
                style={{ background: "hsla(var(--primary)/0.1)", border: "1px solid hsla(var(--primary)/0.35)", color: "hsl(var(--primary))" }}>
                <Mic size={20} /> Create Profile by Voice
              </button>
            </div>
          </FadeIn>
          <FadeIn delay={0.65}>
            <p className="mt-5 text-xs text-muted-foreground opacity-60">Privacy-first. Human-approved. Built with care.</p>
          </FadeIn>
        </div>
        <motion.div className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <div className="w-px h-16 mx-auto opacity-20"
            style={{ background: "linear-gradient(to bottom, hsl(var(--foreground)), transparent)" }} />
        </motion.div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section className="py-28 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { stat: "1 in 4", label: "adults report feeling lonely", sub: "Loneliness is now classified as a public health crisis worldwide." },
              { stat: "50M+", label: "children lack mentorship access", sub: "Millions of kids grow up without guidance from experienced adults in their communities." },
              { stat: "Priceless", label: "Intergenerational Wisdom", sub: "Retirees hold decades of knowledge and are eager to share it meaningfully." },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.12}>
                <div className="p-8 rounded-3xl h-full" style={{ background: "hsla(var(--card)/1)", border: "1px solid hsla(var(--card-border)/1)" }}>
                  <div className="text-4xl md:text-5xl font-serif font-medium text-primary mb-3">{item.stat}</div>
                  <div className="text-lg font-medium mb-3">{item.label}</div>
                  <div className="text-sm text-muted-foreground leading-relaxed">{item.sub}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE STORY ── */}
      <section id="story" className="py-32 relative overflow-hidden">
        <Orb className="w-[600px] h-[600px] top-0 right-0 opacity-10" style={{ background: "hsl(214 80% 55%)" }} />
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="relative rounded-[2rem] overflow-hidden aspect-[4/3]">
                <img src="/story-photo.png" alt="Grandmother reading with grandchild" className="w-full h-full object-cover" />
                <div className="absolute inset-0" style={{ background: "linear-gradient(to top, hsl(var(--background)) 0%, transparent 50%)" }} />
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl backdrop-blur-md flex items-center gap-4"
                  style={{ background: "hsla(var(--background)/0.85)", border: "1px solid hsla(var(--primary)/0.4)" }}>
                  <div className="flex-1">
                    <div className="text-xs text-muted-foreground mb-1">Wisera Match: Margaret & Alex</div>
                    <div className="w-full rounded-full h-2 overflow-hidden" style={{ background: "hsla(var(--primary)/0.2)" }}>
                      <motion.div className="h-full rounded-full" style={{ background: "hsl(var(--primary))" }}
                        initial={{ width: "0%" }} whileInView={{ width: "97%" }} viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }} />
                    </div>
                  </div>
                  <div className="text-2xl font-serif font-bold flex-shrink-0"
                    style={{ color: "hsl(var(--primary))", textShadow: "0 0 20px hsla(var(--primary)/0.5)" }}>97%</div>
                </div>
              </div>
            </FadeIn>

            <div>
              <FadeIn>
                <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">A Real Story</div>
                <h2 className="text-3xl md:text-5xl font-serif mb-8 leading-tight">The Human at the Center</h2>
              </FadeIn>
              <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
                <FadeIn delay={0.1}>
                  <p><strong className="text-foreground">Meet Margaret.</strong> A retired teacher who lost her husband. Wisera's AI detects subtle shifts in her social engagement — predicting increasing loneliness risk before she even feels it herself.</p>
                </FadeIn>
                <FadeIn delay={0.2}>
                  <p>The system identifies <strong className="text-foreground">Alex</strong>, age 10 — struggling with reading, whose parents work long hours, but who loves science and storytelling.</p>
                </FadeIn>
                <FadeIn delay={0.3}>
                  <div className="rounded-2xl p-6 flex items-center gap-6"
                    style={{ background: "hsla(var(--primary)/0.08)", border: "1px solid hsla(var(--primary)/0.3)" }}>
                    <div className="flex-shrink-0 text-center">
                      <div className="text-5xl font-serif font-bold" style={{ color: "hsl(var(--primary))", textShadow: "0 0 24px hsla(var(--primary)/0.5)" }}>97%</div>
                      <div className="text-xs text-muted-foreground mt-1 font-medium uppercase tracking-wider">Compatibility</div>
                    </div>
                    <div className="flex-1 space-y-2">
                      {[{ label: "Personality Fit", pct: 99 }, { label: "Teaching Style", pct: 96 }, { label: "Shared Interests", pct: 94 }].map((bar) => (
                        <div key={bar.label}>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-muted-foreground">{bar.label}</span>
                            <span className="text-primary font-semibold">{bar.pct}%</span>
                          </div>
                          <div className="w-full rounded-full h-1.5" style={{ background: "hsla(var(--primary)/0.15)" }}>
                            <motion.div className="h-full rounded-full" style={{ background: "hsl(var(--primary))" }}
                              initial={{ width: "0%" }} whileInView={{ width: `${bar.pct}%` }} viewport={{ once: true }}
                              transition={{ duration: 1, delay: 0.5, ease: "easeOut" }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeIn>
                <FadeIn delay={0.4}>
                  <div className="p-6 rounded-2xl" style={{ background: "hsla(var(--card)/1)", border: "1px solid hsla(var(--card-border)/1)" }}>
                    <p className="font-serif text-xl text-foreground italic mb-2">"Alex's academic confidence soared. Margaret found her purpose again."</p>
                    <p className="text-sm text-muted-foreground">Wisera didn't replace humans. It empowered them to find each other.</p>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROFILE TYPES ── */}
      <section id="profiles" className="py-32 relative overflow-hidden"
        style={{ background: "hsla(var(--card)/0.4)", borderTop: "1px solid hsla(var(--border)/1)", borderBottom: "1px solid hsla(var(--border)/1)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">Two Paths, One Network</div>
            <h2 className="text-3xl md:text-5xl font-serif mb-6">Join as Who You Are</h2>
            <p className="text-lg text-muted-foreground">
              Wisera connects those with lived wisdom to those who are ready to receive it. Every journey starts with your story.
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Wisdom Profile */}
            <FadeIn delay={0.1}>
              <motion.div whileHover={{ y: -4 }} className="rounded-3xl overflow-hidden h-full"
                style={{ background: "hsla(var(--card)/1)", border: "1px solid hsla(var(--primary)/0.25)" }}>
                <div className="p-6" style={{ background: "linear-gradient(135deg, hsla(var(--primary)/0.15), hsla(var(--primary)/0.05))", borderBottom: "1px solid hsla(var(--primary)/0.2)" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center text-primary" style={{ background: "hsla(var(--primary)/0.2)" }}>
                      <BookOpen size={22} />
                    </div>
                    <div>
                      <div className="font-serif text-xl font-semibold">Wisdom Profile</div>
                      <div className="text-xs text-primary font-medium">For Older Adults</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">Share your wisdom, stories, mentorship, companionship, skills, and life guidance with the next generation.</p>
                </div>
                <div className="p-6 space-y-3">
                  {[
                    { label: "Name & Age Range", icon: "👤" },
                    { label: "Location & Languages Spoken", icon: "🌏" },
                    { label: "Areas of Wisdom or Experience", icon: "✨" },
                    { label: "Hobbies & Interests", icon: "🎨" },
                    { label: "What You Enjoy Teaching or Sharing", icon: "📖" },
                    { label: "Availability", icon: "📅" },
                    { label: "Preferred Style: Phone, Video, or In-Person", icon: "💬" },
                    { label: "Safety & Verification Status", icon: "🛡️" },
                    { label: "Personal Story or Bio", icon: "💛" },
                  ].map((field) => (
                    <div key={field.label} className="flex items-center gap-3 text-sm py-2 rounded-xl px-3 transition-colors"
                      style={{ border: "1px solid hsla(var(--border)/1)" }}>
                      <span>{field.icon}</span>
                      <span className="text-foreground/85">{field.label}</span>
                    </div>
                  ))}
                  <button onClick={onVoice} data-testid="button-wisdom-voice"
                    className="w-full mt-2 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all hover:opacity-90"
                    style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))", boxShadow: "0 0 20px hsla(var(--primary)/0.3)" }}>
                    <Mic size={16} /> Create by Voice
                  </button>
                </div>
              </motion.div>
            </FadeIn>

            {/* Youth Profile */}
            <FadeIn delay={0.2}>
              <motion.div whileHover={{ y: -4 }} className="rounded-3xl overflow-hidden h-full"
                style={{ background: "hsla(var(--card)/1)", border: "1px solid hsla(214 80% 55% / 0.3)" }}>
                <div className="p-6" style={{ background: "linear-gradient(135deg, hsla(214 80% 55% / 0.15), hsla(214 80% 55% / 0.05))", borderBottom: "1px solid hsla(214 80% 55% / 0.2)" }}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background: "hsla(214 80% 55% / 0.2)", color: "hsl(214 80% 75%)" }}>
                      <Users size={22} />
                    </div>
                    <div>
                      <div className="font-serif text-xl font-semibold">Youth Profile</div>
                      <div className="text-xs font-medium" style={{ color: "hsl(214 80% 75%)" }}>For Students, Families & Young Adults</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">Find mentorship, tutoring, emotional support, life advice, language practice, companionship, or cultural learning.</p>
                </div>
                <div className="p-6 space-y-3">
                  {[
                    { label: "Name & Age Range", icon: "👤" },
                    { label: "Location & Languages Spoken", icon: "🌏" },
                    { label: "What Kind of Support You're Looking For", icon: "🌱" },
                    { label: "Interests", icon: "💡" },
                    { label: "Schedule & Availability", icon: "📅" },
                    { label: "Preferred Match Type", icon: "🤝" },
                    { label: "Parent/Guardian Approval (if minor)", icon: "🛡️" },
                    { label: "Safety & Verification Status", icon: "✅" },
                    { label: "Short Bio", icon: "💬" },
                  ].map((field) => (
                    <div key={field.label} className="flex items-center gap-3 text-sm py-2 rounded-xl px-3 transition-colors"
                      style={{ border: "1px solid hsla(var(--border)/1)" }}>
                      <span>{field.icon}</span>
                      <span className="text-foreground/85">{field.label}</span>
                    </div>
                  ))}
                  <button onClick={onVoice} data-testid="button-youth-voice"
                    className="w-full mt-2 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all hover:opacity-90"
                    style={{ background: "hsl(214 80% 55%)", color: "white", boxShadow: "0 0 20px hsla(214 80% 55% / 0.3)" }}>
                    <Mic size={16} /> Create by Voice
                  </button>
                </div>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── VOICE AI SECTION ── */}
      <section className="py-32 relative overflow-hidden">
        <Orb className="w-[500px] h-[500px] top-0 right-0 opacity-12" style={{ background: "hsl(var(--primary))" }} />
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">AI Voice Guide</div>
              <h2 className="text-3xl md:text-4xl font-serif mb-6 leading-tight">Prefer talking instead of typing?</h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Our AI guide can help you create your profile by voice. Warm, patient, and easy to use — especially designed for older adults who find typing difficult.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Simply click the button and our AI will ask you a few gentle questions. It will listen, understand, and write your profile for you — ready to review and save.
              </p>
              <button onClick={onVoice} data-testid="button-voice-create"
                className="flex items-center gap-3 px-8 py-4 rounded-full font-semibold text-lg transition-all hover:opacity-90"
                style={{ background: "hsl(var(--primary))", color: "hsl(var(--primary-foreground))", boxShadow: "0 0 32px hsla(var(--primary)/0.4)" }}>
                <Mic size={22} /> Create Profile by Voice
              </button>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="space-y-3">
                {voiceQuestions.map((q, i) => (
                  <motion.div key={i} whileHover={{ x: 4 }}
                    className="flex items-start gap-4 p-4 rounded-2xl cursor-default transition-all"
                    style={{ background: "hsla(var(--card)/1)", border: "1px solid hsla(var(--card-border)/1)" }}>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                      style={{ background: "hsla(var(--primary)/0.15)", color: "hsl(var(--primary))" }}>
                      {i + 1}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{q}</p>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="py-32 relative"
        style={{ background: "hsla(var(--card)/0.4)", borderTop: "1px solid hsla(var(--border)/1)", borderBottom: "1px solid hsla(var(--border)/1)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center max-w-2xl mx-auto mb-16">
            <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">Trusted by Families</div>
            <h2 className="text-3xl md:text-5xl font-serif mb-4">Real Connections. Real Stories.</h2>
            <p className="text-lg text-muted-foreground">Hear from the wisdom sharers and the families who found them.</p>
          </FadeIn>

          <div className="mb-10">
            <FadeIn>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "hsla(var(--primary)/0.15)" }}>
                  <BookOpen size={16} className="text-primary" />
                </div>
                <h3 className="font-serif text-xl">Reviews for Wisdom Members</h3>
              </div>
            </FadeIn>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  name: "The Chen Family",
                  initials: "CF",
                  relationship: "Youth family",
                  date: "March 2026",
                  text: "Mrs. Chu has been incredible with our daughter. She shares stories, helps her practice Mandarin, and brings so much warmth to every call. We feel like she is part of our family now.",
                },
                {
                  name: "Amara K.",
                  initials: "AK",
                  relationship: "Student",
                  date: "January 2026",
                  text: "Mr. Thomas helped me understand history in a way school never could. His stories from the civil rights movement made everything real. I look forward to our calls every week.",
                },
                {
                  name: "The Patel Family",
                  initials: "PF",
                  relationship: "Youth family",
                  date: "April 2026",
                  text: "Dr. Rao shares her medical wisdom with our son who wants to become a doctor. She is patient, kind, and has opened doors we never expected. Wisera changed our lives.",
                },
              ].map((r, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <ReviewCard {...r} />
                </FadeIn>
              ))}
            </div>
          </div>

          <div>
            <FadeIn>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "hsla(214 80% 55% / 0.15)" }}>
                  <Users size={16} style={{ color: "hsl(214 80% 75%)" }} />
                </div>
                <h3 className="font-serif text-xl">Reviews for Youth Members</h3>
              </div>
            </FadeIn>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  name: "Margaret L.",
                  initials: "ML",
                  relationship: "Wisdom member",
                  date: "February 2026",
                  text: "Jack is thoughtful, respectful, and genuinely curious. It has been a joy sharing life lessons with him. He reminds me why teaching was my greatest calling.",
                },
                {
                  name: "Professor Williams",
                  initials: "PW",
                  relationship: "Wisdom member",
                  date: "March 2026",
                  text: "Sofia asks the most beautiful questions. At 83 I thought my days of mentoring were behind me. Wisera proved me completely wrong. This has given me new energy.",
                },
                {
                  name: "Mrs. Nakamura",
                  initials: "MN",
                  relationship: "Wisdom member",
                  date: "April 2026",
                  text: "Helping Lena learn Japanese cooking over video calls is the highlight of my week. She is so enthusiastic. I feel valued, connected, and alive again.",
                },
              ].map((r, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <ReviewCard {...r} />
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── LIVING HUMAN GRAPH ── */}
      <section id="graph" className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="text-center max-w-3xl mx-auto mb-20">
            <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">The Foundation</div>
            <h2 className="text-3xl md:text-5xl font-serif mb-6">The Living Human Graph</h2>
            <p className="text-lg text-muted-foreground">
              Instead of static profiles, Wisera continuously builds a secure, privacy-first map of what makes each person uniquely human.
            </p>
          </FadeIn>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <FadeIn className="lg:row-span-2">
              <motion.div whileHover={{ scale: 1.01 }} className="h-full min-h-[280px] rounded-3xl overflow-hidden flex flex-col"
                style={{ background: "linear-gradient(135deg, hsla(var(--primary)/0.12), hsla(214 80% 55% / 0.08))", border: "1px solid hsla(var(--primary)/0.3)" }}>
                <div className="p-5 border-b" style={{ borderColor: "hsla(var(--primary)/0.2)" }}>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-primary" />
                    <span className="font-semibold text-sm text-primary uppercase tracking-widest">Location</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">Geographic proximity and community context</p>
                </div>
                <div className="flex-1 relative"><MapVisual /></div>
              </motion.div>
            </FadeIn>
            <FadeIn delay={0.08} className="lg:col-span-2">
              <motion.div whileHover={{ scale: 1.01 }} className="p-6 rounded-3xl flex items-start gap-4"
                style={{ background: "linear-gradient(135deg, hsla(214 80% 55% / 0.12), hsla(var(--primary)/0.06))", border: "1px solid hsla(214 80% 55% / 0.3)" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "hsla(214 80% 55% / 0.2)" }}>
                  <Globe size={18} style={{ color: "hsl(214 80% 75%)" }} />
                </div>
                <div className="flex-1">
                  <div className="font-semibold mb-1" style={{ color: "hsl(214 80% 80%)" }}>Language</div>
                  <p className="text-xs text-muted-foreground mb-3">Native tongue, fluency levels, and cultural communication nuances</p>
                  <div className="flex flex-wrap gap-2">
                    {["English", "Mandarin", "Spanish", "Japanese", "French", "+40 more"].map((lang) => (
                      <span key={lang} className="px-2.5 py-1 rounded-full text-xs font-medium"
                        style={{ background: "hsla(214 80% 55% / 0.15)", border: "1px solid hsla(214 80% 55% / 0.3)", color: "hsl(214 80% 80%)" }}>
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </FadeIn>
            {["Personal Goals", "Interests", "Communication Styles", "Emotional Patterns", "Learning Needs", "Schedules", "Cognitive Preferences", "Family Dynamics", "Life Experiences"].map((node, i) => (
              <FadeIn key={node} delay={0.15 + i * 0.06}>
                <motion.div whileHover={{ scale: 1.03 }} className="p-5 rounded-2xl flex items-center justify-center text-center cursor-default min-h-[72px]"
                  style={{ background: "hsla(var(--background)/0.7)", border: "1px solid hsla(var(--border)/1)", backdropFilter: "blur(8px)" }}>
                  <span className="font-medium text-sm text-foreground/80">{node}</span>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── AGENTS ── */}
      <section id="agents" className="py-32"
        style={{ background: "hsla(var(--card)/0.4)", borderTop: "1px solid hsla(var(--border)/1)", borderBottom: "1px solid hsla(var(--border)/1)" }}>
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn className="mb-16 max-w-2xl">
            <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">Intelligence</div>
            <h2 className="text-3xl md:text-5xl font-serif mb-6 leading-tight">Multi-Agent Architecture</h2>
            <p className="text-lg text-muted-foreground">Five specialized AI agents work in concert to ensure every connection is safe, meaningful, and lasting.</p>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: HeartHandshake, title: "Compatibility Agent", number: "01", desc: "Optimizes for personality fit, energy levels, teaching style, and emotional compatibility." },
              { icon: ShieldCheck, title: "Safety & Trust Agent", number: "02", desc: "Monitors identity verification, background checks, anomaly detection, and behavioral risk signals." },
              { icon: BrainCircuit, title: "Predictive Support Agent", number: "03", desc: "Forecasts loneliness risk, emotional disengagement, learning gaps, and future support needs." },
              { icon: Network, title: "Memory Graph Agent", number: "04", desc: "Builds dynamic relationship maps, preserves shared experiences, and evolves user context over time." },
              { icon: GitMerge, title: "Scenario Simulation Agent", number: "05", desc: "Simulates potential outcomes, engagement success probability, and relationship sustainability scores." },
            ].map((agent, i) => (
              <FadeIn key={agent.title} delay={i * 0.1}>
                <motion.div whileHover={{ y: -4 }} className="p-8 rounded-3xl h-full"
                  style={{ background: "hsla(var(--card)/1)", border: "1px solid hsla(var(--card-border)/1)" }}>
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-primary" style={{ background: "hsla(var(--primary)/0.14)" }}>
                      <agent.icon size={22} />
                    </div>
                    <span className="text-xs font-mono font-semibold" style={{ color: "hsla(var(--primary)/0.5)" }}>{agent.number}</span>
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
      <section className="py-32">
        <div className="max-w-5xl mx-auto px-6">
          <FadeIn className="text-center mb-16">
            <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">Our Commitment</div>
            <h2 className="text-3xl md:text-5xl font-serif mb-4">Human-Centered Principles</h2>
            <p className="text-muted-foreground text-lg">Technology that respects humanity — always.</p>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { title: "AI augments humans, never replaces them", detail: "Every Wisera recommendation empowers people to decide and act — the AI surfaces opportunities, humans choose." },
              { title: "Privacy-first architecture", detail: "Data is processed with local-first principles. Your human graph belongs to you." },
              { title: "Explainable recommendations", detail: "You always know why a match was suggested. No black boxes, ever." },
              { title: "Human approval for all matches", detail: "No connection happens without informed, enthusiastic consent from both parties." },
              { title: "Transparent trust scoring", detail: "Safety scores are visible, auditable, and updated continuously as relationships evolve." },
              { title: "Local-first data processing", detail: "Sensitive context is processed on-device wherever possible, minimizing exposure." },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div className="p-6 rounded-2xl flex gap-4" style={{ background: "hsla(var(--background)/0.8)", border: "1px solid hsla(var(--border)/1)" }}>
                  <div className="w-2 h-2 rounded-full mt-2 flex-shrink-0" style={{ background: "hsl(var(--primary))" }} />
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

      {/* ── IMPACT ── */}
      <section id="impact" className="py-32 relative overflow-hidden"
        style={{ background: "hsla(var(--card)/0.4)", borderTop: "1px solid hsla(var(--border)/1)", borderBottom: "1px solid hsla(var(--border)/1)" }}>
        <Orb className="w-[800px] h-[800px] -bottom-40 left-1/2 -translate-x-1/2 opacity-12" style={{ background: "hsl(214 80% 55%)" }} />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <FadeIn>
            <div className="text-sm text-primary font-semibold uppercase tracking-widest mb-4">The Vision</div>
            <h2 className="text-4xl md:text-6xl font-serif mb-12 leading-tight">The Impact We're Building</h2>
          </FadeIn>
          <FadeIn delay={0.2} className="flex flex-wrap justify-center gap-3 mb-20">
            {["Reduce Loneliness", "Preserve Intergenerational Wisdom", "Support Childcare", "Improve Education", "Enhance Mental Wellbeing", "Strengthen Communities"].map((impact) => (
              <span key={impact} className="px-5 py-2 rounded-full text-sm md:text-base font-medium"
                style={{ background: "hsla(var(--primary)/0.1)", border: "1px solid hsla(var(--primary)/0.3)", color: "hsl(var(--primary))" }}>
                {impact}
              </span>
            ))}
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="relative p-10 md:p-16 rounded-[2.5rem] overflow-hidden"
              style={{ background: "hsla(var(--card)/1)", border: "1px solid hsla(var(--card-border)/1)", boxShadow: "0 40px 100px hsla(214 80% 55% / 0.15)" }}>
              <div className="absolute top-0 left-0 right-0 h-px"
                style={{ background: "linear-gradient(to right, transparent, hsl(var(--primary)), transparent)", opacity: 0.6 }} />
              <h3 className="text-2xl md:text-3xl font-serif mb-3">Ready to connect?</h3>
              <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                Wisera is not just a matching app. It is a trusted intergenerational wisdom network — built for legacy, belonging, and human connection.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button onClick={onLogin} data-testid="button-cta-login"
                  className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg transition-all hover:opacity-90"
                  style={{ boxShadow: "0 0 30px hsla(var(--primary)/0.4)" }}>
                  Log In to Wisera
                </button>
                <button onClick={onVoice} data-testid="button-cta-voice"
                  className="px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 transition-all hover:opacity-90"
                  style={{ background: "hsla(var(--primary)/0.1)", border: "1px solid hsla(var(--primary)/0.3)", color: "hsl(var(--primary))" }}>
                  <Mic size={20} /> Create Profile by Voice
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10" style={{ borderTop: "1px solid hsla(var(--border)/1)" }}>
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="font-serif text-2xl font-semibold"
            style={{ color: "hsl(var(--primary))", textShadow: "0 0 20px hsla(var(--primary)/0.4)" }}>
            Wisera
          </div>
          <p>© {new Date().getFullYear()} Wisera. Human-Centered AI.</p>
          <p className="italic opacity-60">"Predicting connection before people feel alone."</p>
        </div>
      </footer>
    </div>
  );
}

/* ─── App ─── */
function AppShell() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [voiceOpen, setVoiceOpen] = useState(false);

  return (
    <>
      <Navigation onLogin={() => setLoginOpen(true)} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <VoiceProfileModal open={voiceOpen} onClose={() => setVoiceOpen(false)} />
      <LandingPage onLogin={() => setLoginOpen(true)} onVoice={() => setVoiceOpen(true)} />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Switch>
            <Route path="/" component={AppShell} />
            <Route component={NotFound} />
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

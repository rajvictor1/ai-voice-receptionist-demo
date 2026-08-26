import { Calendar, MessageSquare, Shield, Sparkles, PhoneOff, Clock } from "lucide-react";

const features = [
  {
    icon: Calendar,
    title: "Books appointments live",
    desc: "Checks real-time calendar slots and schedules directly into your practice management system.",
  },
  {
    icon: MessageSquare,
    title: "Answers common questions",
    desc: "Hours, location, accepted insurance, pricing ranges, procedures — all handled naturally.",
  },
  {
    icon: Shield,
    title: "HIPAA-ready handling",
    desc: "Built on healthcare-grade voice infrastructure with BAA, encryption, and audit logs.",
  },
  {
    icon: Sparkles,
    title: "Sounds human",
    desc: "Low-latency, natural voice with interruption handling and context memory.",
  },
  {
    icon: PhoneOff,
    title: "Overflow + after-hours",
    desc: "Picks up when your front desk misses a call, during lunch, and after closing.",
  },
  {
    icon: Clock,
    title: "Instant call summaries",
    desc: "Get a transcript + action summary via email/SMS/Slack after every call.",
  },
];

export default function Solution() {
  return (
    <section className="bg-slate-900 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            What the AI agent does for your clinic
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            It's not just an answering machine — it's a 24/7 scheduling and lead-capture employee.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 transition hover:border-indigo-500/40">
              <f.icon className="mb-4 h-8 w-8 text-indigo-400" />
              <h3 className="mb-2 text-lg font-semibold text-white">{f.title}</h3>
              <p className="text-sm text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

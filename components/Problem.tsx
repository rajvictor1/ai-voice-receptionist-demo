import { AlertTriangle, Clock, Voicemail } from "lucide-react";

export default function Problem() {
  return (
    <section className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            The average dental clinic loses{" "}
            <span className="text-rose-400">$15,000/month</span> to missed calls
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Front desks get overwhelmed. Voicemail doesn't convert. Patients call the next clinic on Google.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              icon: Clock,
              stat: "62%",
              label: "of calls to small businesses go unanswered",
            },
            {
              icon: Voicemail,
              stat: "85%",
              label: "of callers who hit voicemail never call back",
            },
            {
              icon: AlertTriangle,
              stat: "$126K",
              label: "average annual revenue lost per clinic",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center">
              <item.icon className="mx-auto mb-4 h-10 w-10 text-rose-400" />
              <div className="text-4xl font-bold text-white">{item.stat}</div>
              <div className="mt-2 text-sm text-slate-400">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

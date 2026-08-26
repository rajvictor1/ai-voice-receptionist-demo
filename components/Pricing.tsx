import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$997",
    period: "setup + $247/mo",
    target: "Single-location dental clinics",
    features: [
      "AI answers up to 500 minutes/mo",
      "Appointment booking integration",
      "Basic FAQ handling",
      "Call summaries via email",
      "Standard support",
    ],
  },
  {
    name: "Growth",
    price: "$2,497",
    period: "setup + $497/mo",
    target: "Multi-provider practices",
    featured: true,
    features: [
      "AI answers up to 2,000 minutes/mo",
      "Multi-calendar scheduling",
      "Insurance verification Q&A",
      "Emergency triage routing",
      "CRM write-back + Slack alerts",
      "Priority support",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "from $1,200/mo",
    target: "Multi-location dental groups",
    features: [
      "Unlimited minutes",
      "White-glove onboarding",
      "Custom voice + brand persona",
      "Advanced analytics dashboard",
      "HIPAA BAA + audit logs",
      "Dedicated account manager",
    ],
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-slate-900 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Simple, ROI-positive pricing
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            One booked appointment per month usually pays for the agent.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 ${
                plan.featured
                  ? "border-indigo-500 bg-indigo-950/20 shadow-lg shadow-indigo-900/20"
                  : "border-slate-700 bg-slate-950/50"
              }`}
            >
              <div className="mb-4 text-sm font-medium text-indigo-300">
                {plan.name}
              </div>
              <div className="mb-2 text-4xl font-bold text-white">{plan.price}</div>
              <div className="mb-6 text-sm text-slate-400">{plan.period}</div>
              <div className="mb-6 text-xs text-slate-500">{plan.target}</div>

              <ul className="mb-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`block rounded-xl px-6 py-3 text-center text-sm font-semibold transition ${
                  plan.featured
                    ? "bg-indigo-500 text-white hover:bg-indigo-400"
                    : "border border-slate-500 text-white hover:bg-slate-800"
                }`}
              >
                Get started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

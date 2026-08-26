import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    q: "How quickly can we go live?",
    a: "Most single-location dental clinics are live within 7–10 business days. That includes voice setup, calendar integration, FAQ training, and test calls.",
  },
  {
    q: "Will it sound robotic?",
    a: "No. We use low-latency voice AI with natural tone, interruption handling, and filler-word smoothing. Most callers don't realize it's an AI until told.",
  },
  {
    q: "Is this HIPAA compliant?",
    a: "Yes. We deploy on healthcare-grade voice infrastructure (Retell/Vapi/Bland healthcare tiers), sign a BAA, encrypt data in transit and at rest, and log every call.",
  },
  {
    q: "What practice management systems do you integrate with?",
    a: "We can write appointments into Dentrix, Open Dental, Eaglesoft, or any system with a modern API or webhook. For older systems, we send structured summaries for manual entry.",
  },
  {
    q: "What happens with complex calls or emergencies?",
    a: "The AI identifies emergencies and transfers immediately to your on-call staff. For complex non-emergency cases, it captures details and schedules a callback.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-slate-950 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Frequently asked questions</h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <details
              key={faq.q}
              className="group rounded-xl border border-slate-800 bg-slate-900/50"
            >
              <summary className="flex cursor-pointer items-center justify-between p-5 text-white">
                <span className="font-medium">{faq.q}</span>
                <ChevronDown className="h-5 w-5 text-slate-400 group-open:hidden" />
                <ChevronUp className="hidden h-5 w-5 text-slate-400 group-open:block" />
              </summary>
              <div className="px-5 pb-5 text-sm text-slate-400">{faq.a}</div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

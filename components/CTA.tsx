"use client";

import { Calendar, ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section id="cta" className="bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 py-20">
      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Stop losing patients to missed calls
        </h2>
        <p className="mt-4 text-lg text-slate-300">
          Book a free 15-minute strategy call. We'll show you exactly how many calls
          your clinic is missing and what an AI receptionist would recover.
        </p>

        <form
          className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            alert("This is a agent form. In production, it would send to your CRM/email.");
          }}
        >
          <input
            type="email"
            placeholder="Enter your clinic email"
            required
            className="flex-1 rounded-xl border border-slate-600 bg-slate-950 px-4 py-3 text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 font-semibold text-white transition hover:bg-indigo-400"
          >
            <Calendar className="h-4 w-4" />
            Book strategy call
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-4 text-xs text-slate-500">
          No commitment. No credit card. HIPAA-compliant agent available.
        </p>
      </div>
    </section>
  );
}

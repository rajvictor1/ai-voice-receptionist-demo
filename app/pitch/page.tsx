"use client";

import { Phone, Calendar, Clock, TrendingUp, Shield, MessageSquare } from "lucide-react";

export default function PitchDeck() {
  return (
    <div className="min-h-screen bg-slate-950 p-6 text-white">
      <div className="mx-auto max-w-3xl space-y-8">
        <!-- Slide 1 -->
        <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-indigo-950 p-10 text-center">
          <div className="mb-4 inline-flex rounded-full bg-indigo-500/20 px-4 py-1.5 text-sm font-medium text-indigo-300">
            BrandOps AI Automation Case Study
          </div>
          <h1 className="text-4xl font-bold md:text-5xl">
            AI Voice Receptionist for Dental Clinics
          </h1>
          <p className="mt-4 text-lg text-slate-300">
            How we helped a dental practice recover $15K/month in lost revenue from missed calls.
          </p>
        </section>

        <!-- Slide 2: Problem -->
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-rose-400">
            <Phone className="h-7 w-7" />
            The Problem
          </h2>
          <ul className="space-y-4 text-slate-300">
            <li className="flex gap-3">
              <span className="font-bold text-rose-400">62%</span> of calls to small dental clinics go unanswered.
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-rose-400">85%</span> of callers who hit voicemail never call back.
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-rose-400">47%</span> of calls happen after hours or during lunch breaks.
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-rose-400">$126K/year</span> average revenue lost per clinic to missed calls.
            </li>
          </ul>
        </section>

        <!-- Slide 3: Solution -->
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-indigo-400">
            <MessageSquare className="h-7 w-7" />
            The Solution
          </h2>
          <p className="mb-6 text-slate-300">
            We built a 24/7 AI voice agent that answers every call, books appointments, answers FAQs,
            and routes emergencies.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Calendar, text: "Books appointments directly into the clinic calendar" },
              { icon: Clock, text: "Answers in 2 seconds, day or night" },
              { icon: Shield, text: "HIPAA-ready with BAA, encryption, and audit logs" },
              { icon: TrendingUp, text: "Sends call summaries and transcripts to staff" },
            ].map((item) => (
              <div key={item.text} className="flex items-start gap-3 rounded-xl bg-slate-950/60 p-4">
                <item.icon className="mt-0.5 h-5 w-5 text-indigo-400" />
                <span className="text-sm text-slate-300">{item.text}</span>
              </div>
            ))}
          </div>
        </section>

        <!-- Slide 4: Results -->
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="mb-6 text-2xl font-bold text-emerald-400">Results</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="text-center">
              <div className="text-4xl font-bold text-white">40% → 3%</div>
              <div className="mt-1 text-sm text-slate-400">Missed call rate</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white">120+</div>
              <div className="mt-1 text-sm text-slate-400">AI bookings/month</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white">$15K+</div>
              <div className="mt-1 text-sm text-slate-400">Revenue recovered/month</div>
            </div>
          </div>
        </section>

        <!-- Slide 5: Stack -->
        <section className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="mb-6 text-2xl font-bold text-white">Tech Stack</h2>
          <div className="flex flex-wrap gap-3">
            {["Vapi / Bland / Retell AI", "Next.js", "n8n", "OpenAI", "Practice Management API", "Slack/Email alerts"].map((tech) => (
              <span key={tech} className="rounded-full border border-slate-700 bg-slate-950 px-4 py-2 text-sm text-slate-300">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <!-- Slide 6: CTA -->
        <section className="rounded-2xl border border-slate-800 bg-gradient-to-br from-indigo-950 to-slate-900 p-10 text-center">
          <h2 className="text-2xl font-bold text-white">Want this for your clinic?</h2>
          <p className="mt-3 text-slate-300">
            We build custom AI voice receptionists for dental, medical, and service businesses in the US, UK, and Australia.
          </p>
          <div className="mt-6 text-xl font-bold text-indigo-300">
            Setup: $2,497 | Retainer: $497/mo
          </div>
          <a
            href="https://ai-voice-receptionist-agent-p58ktcyml-homeo-clinic.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block rounded-xl bg-indigo-500 px-8 py-3 font-semibold text-white transition hover:bg-indigo-400"
          >
            See the live agent
          </a>
        </section>
      </div>
    </div>
  );
}

"use client";

import { Phone, Calendar, ArrowRight, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 py-20 md:py-28">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.25),transparent_40%)]" />
      </div>
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div className="text-left">
            <div className="mb-6 inline-flex items-center rounded-full border border-indigo-400/30 bg-indigo-400/10 px-4 py-1.5 text-sm font-medium text-indigo-300">
              🦷 Built for dental clinics
            </div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              Your AI receptionist answers{" "}
              <span className="text-indigo-400">every patient call</span>{" "}
              24/7
            </h1>
            <p className="mt-6 text-lg text-slate-300 md:text-xl">
              Missed calls = lost patients. Our AI voice agent books appointments,
              answers insurance and hours questions, and routes emergencies — even
              when your front desk is busy, at lunch, or closed.
            </p>
            
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="#agent"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-8 py-4 font-semibold text-white transition hover:bg-indigo-400"
              >
                <PlayCircle className="h-5 w-5" />
                Hear the AI agent
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-500 bg-slate-900/50 px-8 py-4 font-semibold text-white transition hover:bg-slate-800"
              >
                See pricing
                <ArrowRight className="h-5 w-5" />
              </a>
            </div>

            <div className="mt-10 flex items-center gap-6 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-indigo-400" />
                Books into your existing calendar
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-5 w-5 text-indigo-400" />
                2-second answer time
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-6 shadow-2xl backdrop-blur">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
              </div>
              <span className="text-xs text-slate-400">Live call transcript</span>
            </div>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs font-bold">AI</div>
                <div className="rounded-2xl rounded-tl-none bg-indigo-500/20 px-4 py-3 text-slate-200">
                  “Thank you for calling Bright Smile Dental. This is Ava, your scheduling assistant. How may I help you today?”
                </div>
              </div>
              <div className="flex flex-row-reverse gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-700 text-xs font-bold">P</div>
                <div className="rounded-2xl rounded-tr-none bg-slate-700 px-4 py-3 text-slate-200">
                  “Hi, I need to book a cleaning. Do you have anything tomorrow afternoon?”
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs font-bold">AI</div>
                <div className="rounded-2xl rounded-tl-none bg-indigo-500/20 px-4 py-3 text-slate-200">
                  “I can help with that. We have openings tomorrow at 2 PM and 4:15 PM. Which works better for you?”
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

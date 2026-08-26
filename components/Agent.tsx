"use client";

import { useState } from "react";
import { Play, Pause, Phone } from "lucide-react";

const script = [
  { speaker: "AI", text: "Thank you for calling Bright Smile Dental. This is Ava, your AI scheduling assistant. How may I help you today?" },
  { speaker: "Patient", text: "Hi, I'd like to book a cleaning appointment." },
  { speaker: "AI", text: "Of course. We have openings tomorrow at 2 PM and 4:15 PM, plus Thursday morning at 9:30 AM. Which works best for you?" },
  { speaker: "Patient", text: "Tomorrow at 2 sounds good." },
  { speaker: "AI", text: "Perfect. I've scheduled you for a cleaning tomorrow at 2 PM. May I have your name and phone number to confirm?" },
];

export default function Agent() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);

  const toggle = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    setPlaying(true);
    let current = step;
    const interval = setInterval(() => {
      current += 1;
      if (current >= script.length) {
        clearInterval(interval);
        setPlaying(false);
        setStep(script.length - 1);
      } else {
        setStep(current);
      }
    }, 2800);
  };

  return (
    <section id="agent" className="bg-slate-950 py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Hear how the AI handles a real patient call
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Simulated transcript. The live version can be connected to Vapi, Bland, or Retell AI.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-6 shadow-2xl">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="font-semibold text-white">Incoming patient call</div>
                <div className="text-xs text-slate-400">Simulated voice agent</div>
              </div>
            </div>
            <button
              onClick={toggle}
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-400"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {playing ? "Pause" : "Play agent"}
            </button>
          </div>

          <div className="space-y-4">
            {script.slice(0, step + 1).map((line, i) => (
              <div
                key={i}
                className={`flex gap-3 ${line.speaker === "Patient" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                    line.speaker === "AI"
                      ? "bg-indigo-500 text-white"
                      : "bg-slate-700 text-slate-200"
                  }`}
                >
                  {line.speaker === "AI" ? "AI" : "P"}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                    line.speaker === "AI"
                      ? "rounded-tl-none bg-indigo-500/20 text-indigo-100"
                      : "rounded-tr-none bg-slate-700 text-slate-200"
                  }`}
                >
                  {line.text}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

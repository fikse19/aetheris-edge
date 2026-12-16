"use client";

import React, { useState } from "react";
import { marketing } from "./marketing";

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");

  const scrollTo = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* PERSISTENT HEADER WITH NAVIGATION & CONTACT */}
      <header className="sticky top-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            {/* INLINE VECTOR LOGO EMBLEM */}
            <div className="h-10 w-10 relative flex-shrink-0 rounded-md bg-slate-950 border border-cyan-500/40 flex items-center justify-center p-1.5 shadow-md shadow-cyan-500/10">
              <svg viewBox="0 0 100 100" className="w-full h-full text-cyan-400" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="50" cy="50" rx="42" ry="18" stroke="currentColor" strokeWidth="4" className="text-cyan-200/80" transform="rotate(-25 50 50)" />
                <path d="M50 12 L18 82 H36 L50 48 L64 82 H82 Z" fill="currentColor" />
                <path d="M50 28 L32 72 H42 L50 54 L58 72 H68 Z" fill="#020617" />
                <path d="M50 38 L38 68 H62 Z" fill="currentColor" className="text-cyan-300" />
                <path d="M50 48 L44 68 H56 Z" fill="#020617" />
                <circle cx="50" cy="58" r="4" fill="currentColor" className="text-cyan-200" />
              </svg>
            </div>

            <div className="flex flex-col">
              <span className="font-extrabold tracking-wider text-cyan-400 text-base leading-none">AETHERIS EDGE</span>
              <span className="text-[10px] text-slate-400 tracking-normal mt-1">Top Cover Group LLC</span>
            </div>
          </div>

          <nav className="hidden md:flex space-x-1 lg:space-x-2 bg-slate-950/60 p-1 rounded-lg border border-slate-800 text-xs">
            {[
              { id: "overview", label: "Overview" },
              { id: "landscape", label: "Landscape" },
              { id: "architecture", label: "Architecture" },
              { id: "cybersecurity", label: "Cybersecurity" },
              { id: "benchmarks", label: "Benchmarks" },
              { id: "evaluation", label: "Evaluation" },
              { id: "contact", label: "Contact" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollTo(tab.id)}
                className={`px-3 py-1.5 rounded-md transition-all ${
                  activeTab === tab.id
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-semibold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center space-x-3">
            <a
              href="mailto:nathan@topcovergroup.com"
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-4 py-2 rounded-md transition-all shadow-lg shadow-cyan-500/20"
            >
              Contact Us
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-24">
        {/* SECTION 1: OVERVIEW & STATUS */}
        <section id="overview" className="space-y-6 pt-4">
          <div className="inline-flex items-center space-x-2 bg-cyan-950/50 border border-cyan-800/50 rounded-full px-3 py-1 text-xs text-cyan-300">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span>{marketing.status}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight leading-tight">
            {marketing.tagline}
          </h1>
          
          <p className="text-lg text-slate-400 max-w-3xl leading-relaxed">
            {marketing.description}
          </p>

          <div className="grid md:grid-cols-3 gap-6 pt-6">
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
              <h3 className="text-sm font-semibold text-cyan-400 mb-2">Aetheris Edge Standard</h3>
              <p className="text-xs text-slate-400">{marketing.standard}</p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
              <h3 className="text-sm font-semibold text-cyan-400 mb-2">Protected Enterprise</h3>
              <p className="text-xs text-slate-400">{marketing.enterprise}</p>
            </div>
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl">
              <h3 className="text-sm font-semibold text-cyan-400 mb-2">Technical Discovery</h3>
              <p className="text-xs text-slate-400">{marketing.evaluation}</p>
            </div>
          </div>
        </section>

        {/* SECTION 2: MARKET LANDSCAPE */}
        <section id="landscape" className="space-y-8 border-t border-slate-800/80 pt-12">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Market Landscape</h2>
            <h3 className="text-2xl font-bold text-white mt-1">The Edge Data-Plane Landscape</h3>
            <p className="text-sm text-slate-400 mt-1">Considerations for optimizing eligible structured traffic at distributed infrastructure.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900/30 border border-slate-800/80 p-6 rounded-xl space-y-3">
              <h4 className="text-slate-200 font-semibold text-base">Legacy Hardware</h4>
              <p className="text-xs text-red-400 font-medium">Bandwidth-Heavy & Rigid</p>
              <ul className="text-xs text-slate-400 space-y-2 list-disc list-inside pt-2">
                <li>High power/thermal load</li>
                <li>Massive cloud backhaul</li>
                <li>Fixed capacity scaling</li>
              </ul>
            </div>

            <div className="bg-slate-900/30 border border-slate-800/80 p-6 rounded-xl space-y-3">
              <h4 className="text-slate-200 font-semibold text-base">Point Solutions</h4>
              <p className="text-xs text-yellow-400 font-medium">Fragmented & Complex</p>
              <ul className="text-xs text-slate-400 space-y-2 list-disc list-inside pt-2">
                <li>Complex orchestration</li>
                <li>Uncoordinated overhead</li>
                <li>Security vulnerabilities</li>
              </ul>
            </div>

            <div className="bg-cyan-950/20 border border-cyan-800/50 p-6 rounded-xl space-y-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-cyan-500 text-slate-950 font-bold text-[10px] px-3 py-1 rounded-bl">RECOMMENDED</div>
              <h4 className="text-white font-semibold text-base">Aetheris Edge</h4>
              <p className="text-xs text-cyan-400 font-medium">Unified Tactical Data Plane</p>
              <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside pt-2">
                <li>Software-defined runtime</li>
                <li>Protected Enterprise roadmap</li>
                <li>Inline delta compression</li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 3: ARCHITECTURE */}
        <section id="architecture" className="space-y-8 border-t border-slate-800/80 pt-12">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Architecture</h2>
            <h3 className="text-2xl font-bold text-white mt-1">End-to-End Edge Data Pipeline</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { num: "01", title: "Ingress & Classification", desc: "Identifies supported structured records." },
              { num: "02", title: "Workload-Aware Processing", desc: "Optimizes eligible structured records." },
              { num: "03", title: "Transport", desc: "Uses the agreed evaluation transport boundary." },
              { num: "04", title: "Receive & Restore", desc: "Reconstructs supported records for independent comparison." }
            ].map((step) => (
              <div key={step.num} className="bg-slate-900/40 border border-slate-800 p-5 rounded-lg space-y-2">
                <span className="text-2xl font-black text-cyan-400">{step.num}</span>
                <h4 className="text-sm font-bold text-white">{step.title}</h4>
                <p className="text-xs text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 4: CYBERSECURITY */}
        <section id="cybersecurity" className="space-y-8 border-t border-slate-800/80 pt-12">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Cybersecurity</h2>
            <h3 className="text-2xl font-bold text-white mt-1">Cryptographic Architecture & Progression</h3>
          </div>

          <div className="overflow-x-auto border border-slate-800 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-900 text-slate-300 border-b border-slate-800">
                <tr>
                  <th className="p-4 font-semibold">Security Function</th>
                  <th className="p-4 font-semibold text-cyan-400">Product qualification status</th>
                  <th className="p-4 font-semibold text-slate-400">Target / Roadmap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-slate-300">
                <tr>
                  <td className="p-4 font-medium text-white">Packet Authentication</td>
                  <td className="p-4 text-cyan-300">Qualification pending</td>
                  <td className="p-4 text-slate-400">Subject to security review</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">Payload Encryption</td>
                  <td className="p-4 text-cyan-300">Qualification pending</td>
                  <td className="p-4 text-slate-400">Implementation hardening</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">Key Exchange</td>
                  <td className="p-4 text-cyan-300">Qualification pending</td>
                  <td className="p-4 text-slate-400">Subject to security review</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-white">Hardware Binding</td>
                  <td className="p-4 text-cyan-300">Qualification pending</td>
                  <td className="p-4 text-slate-400">Subject to security review</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION 5: BENCHMARKS */}
        <section id="benchmarks" className="space-y-8 border-t border-slate-800/80 pt-12">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Benchmark Harness</h2>
            <h3 className="text-2xl font-bold text-white mt-1">Laboratory Test Results & Methodology</h3>
            <p className="text-xs text-slate-500 mt-2 italic bg-slate-900/60 p-3 rounded border border-slate-800">
              {marketing.performance}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl text-center space-y-2">
              <span className="text-3xl font-black text-cyan-400">Latency</span>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Measurement objective</h4>
              <p className="text-xs text-slate-400">Measure latency within agreed test boundaries.</p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl text-center space-y-2">
              <span className="text-3xl font-black text-cyan-400">Reduction</span>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Measurement objective</h4>
              <p className="text-xs text-slate-400">Compare paired baseline and optimized bytes with consistent framing.</p>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl text-center space-y-2">
              <span className="text-3xl font-black text-cyan-400">Integrity</span>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Reconstruction objective</h4>
              <p className="text-xs text-slate-400">Independently compare supported input and reconstructed records.</p>
            </div>
          </div>
        </section>

        {/* SECTION 6: EVALUATION */}
        <section id="evaluation" className="space-y-8 border-t border-slate-800/80 pt-12">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Technical Evaluation</h2>
            <h3 className="text-2xl font-bold text-white mt-1">3-Step Technical Evaluation Path</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-xl space-y-2">
              <span className="text-xs font-bold text-cyan-400">STEP 01</span>
              <h4 className="text-base font-bold text-white">Discovery & Staging</h4>
              <p className="text-xs text-slate-400">Define target workload, baseline metrics and authorization prerequisites.</p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-xl space-y-2">
              <span className="text-xs font-bold text-cyan-400">STEP 02</span>
              <h4 className="text-base font-bold text-white">Impairment Testing</h4>
              <p className="text-xs text-slate-400">Subject to authorization, conduct agreed isolated workload and resilience tests.</p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-xl space-y-2">
              <span className="text-xs font-bold text-cyan-400">STEP 03</span>
              <h4 className="text-base font-bold text-white">Reporting & Review</h4>
              <p className="text-xs text-slate-400">Review paired results and determine whether a separate pilot is appropriate.</p>
            </div>
          </div>
        </section>

        {/* DEDICATED CONTACT SECTION */}
        <section id="contact" className="border-t border-slate-800/80 pt-12 space-y-8">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Initiate Joint Evaluation</h2>
            <h3 className="text-2xl font-bold text-white mt-1">Schedule a Technical Review</h3>
            <p className="text-sm text-slate-400 mt-1">{marketing.evaluation}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl space-y-4">
              <h4 className="text-base font-bold text-white">Direct Channels</h4>
              <div className="space-y-2 text-xs text-slate-300">
                <p><span className="text-slate-500">Email:</span> <a href="mailto:nathan@topcovergroup.com" className="text-cyan-400 hover:underline">nathan@topcovergroup.com</a></p>
                <p><span className="text-slate-500">Website:</span> <a href="https://www.aetheris-edge.com" className="text-cyan-400 hover:underline">www.aetheris-edge.com</a></p>
                <p><span className="text-slate-500">Presented by:</span> Top Cover Group LLC</p>
              </div>
            </div>

            <div className="bg-cyan-950/20 border border-cyan-800/50 p-6 rounded-xl space-y-4 flex flex-col justify-between">
              <div>
                <h4 className="text-base font-bold text-white">Technical Diligence Package</h4>
                <p className="text-xs text-slate-400 mt-1">Request approved technical materials, subject to NDA and distribution authorization.</p>
              </div>
              <a
                href="mailto:nathan@topcovergroup.com?subject=Aetheris%20Edge%20Technical%20Diligence%20Request"
                className="inline-block text-center bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-md transition-all shadow-lg shadow-cyan-500/20 mt-2"
              >
                Request Diligence Package
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 bg-slate-900/50 py-12 px-6 mt-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-slate-400">
          <div>
            <p className="font-bold text-slate-200">Top Cover Group LLC</p>
            <p className="text-slate-500">Aetheris Edge Platform</p>
          </div>
          <div className="flex items-center space-x-6">
            <a href="mailto:nathan@topcovergroup.com" className="hover:text-cyan-400 transition-colors">
              nathan@topcovergroup.com
            </a>
            <span>•</span>
            <span>Technical materials subject to authorization</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

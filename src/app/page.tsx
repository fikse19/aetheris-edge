"use client";

import React, { useState } from "react";
import { marketing, industries, engagement } from "./marketing";

export default function Home() {
  const [activeTab, setActiveTab] = useState("overview");
  const [volume, setVolume] = useState(100);
  const [eligible, setEligible] = useState(50);
  const [reduction, setReduction] = useState(30);
  const [rate, setRate] = useState(20);
  const saved = volume * eligible / 100 * reduction / 100;

  const scrollTo = (id: string) => {
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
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

          <nav className="hidden xl:flex space-x-1 lg:space-x-2 bg-slate-950/60 p-1 rounded-lg border border-slate-800 text-xs">
            {[
              { id: "overview", label: "Overview" },
              { id: "products", label: "Products" },
              { id: "industries", label: "Industries" },
              { id: "roi", label: "ROI" },
              { id: "architecture", label: "Architecture" },
              { id: "cybersecurity", label: "Cybersecurity" },
              { id: "benchmarks", label: "Measurement" },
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
      <nav aria-label="Section navigation" className="xl:hidden flex gap-4 overflow-x-auto pt-3 text-xs text-slate-300">{[["overview","Overview"],["products","Products"],["industries","Industries"],["roi","Savings"],["architecture","Architecture"],["benchmarks","Measurement"],["evaluation","Evaluation"]].map(([id,label])=><a key={id} href={`#${id}`} className="whitespace-nowrap py-2">{label}</a>)}</nav></header>

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-24">
        {/* SECTION 1: OVERVIEW & STATUS */}
        <section id="overview" className="scroll-mt-36 space-y-6 pt-4">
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

          <div className="flex flex-wrap gap-4 pt-4"><a href="#evaluation" className="rounded-lg bg-cyan-400 text-slate-950 font-bold px-6 py-3">Explore technical discovery</a><a href="#roi" className="rounded-lg border border-slate-700 px-6 py-3 text-cyan-300">Model potential savings</a></div>
        </section>
        <section id="products" className="scroll-mt-36 space-y-6 border-t border-slate-800 pt-12">
          <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Product portfolio</h2><h3 className="text-3xl font-bold text-white">One platform. Two product paths.</h3>
          <div className="grid md:grid-cols-2 gap-6">{[{name:"Aetheris Edge Standard",status:"Commercial release review",desc:marketing.standard,items:["Eligible structured data optimization","Supported record reconstruction","Controlled workload evaluation"]},{name:"Protected Enterprise",status:"Under development",desc:marketing.enterprise,items:["Protected session roadmap","Enterprise trust control roadmap","Security qualification required"]}].map(p=><article key={p.name} className="rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-900 to-slate-950 p-8"><p className="text-xs uppercase tracking-widest text-cyan-300">{p.status}</p><h4 className="text-2xl font-bold mt-4">{p.name}</h4><p className="text-slate-400 mt-3">{p.desc}</p><ul className="space-y-3 mt-6">{p.items.map(item=><li key={item} className="text-sm text-slate-300 border-t border-slate-800 pt-3">{item}</li>)}</ul></article>)}</div>
        </section>

        {/* SECTION 2: MARKET LANDSCAPE */}
        <section id="landscape" className="scroll-mt-36 space-y-8 border-t border-slate-800/80 pt-12">
          <div><h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Business value</h2><h3 className="text-3xl font-bold text-white mt-2">Make every transmitted byte count.</h3><p className="text-slate-400 mt-3 max-w-3xl">Distributed systems generate structured operational data continuously. Reducing eligible transmissions may help manage capacity and variable transport costs while retaining the information applications need.</p></div>
          <div className="grid md:grid-cols-3 gap-6">{[
            ["Network efficiency","Evaluate whether eligible data can consume less transport capacity."],
            ["Operational continuity","Assess reconstruction integrity and recovery behavior in a controlled test."],
            ["Infrastructure fit","Explore software placement at existing edge and gateway boundaries."]
          ].map(([title,desc])=><div key={title} className="bg-slate-900/50 border border-slate-800 p-6 rounded-xl"><h4 className="font-bold text-cyan-300">{title}</h4><p className="text-sm text-slate-400 mt-3">{desc}</p></div>)}</div>
        </section>
        <section id="industries" className="scroll-mt-36 space-y-8 border-t border-slate-800/80 pt-12">
          <div><h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Industry applications</h2><h3 className="text-3xl font-bold text-white mt-2">Built around distributed data challenges</h3><p className="text-sm text-slate-400 mt-2">Potential evaluation use cases, not deployed customer references.</p></div>
          <div className="grid md:grid-cols-2 gap-6">{industries.map((item,i)=><div key={item.title} className="bg-slate-900/50 border border-slate-800 rounded-xl p-7"><span className="text-xs text-cyan-400 font-bold">0{i+1}</span><h4 className="text-xl font-bold text-white mt-3">{item.title}</h4><p className="text-sm text-slate-400 mt-3">{item.description}</p></div>)}</div>
        </section>
        <section id="roi" className="scroll-mt-36 space-y-6 border-t border-slate-800/80 pt-12">
          <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Interactive scenario model</h2><h3 className="text-3xl font-bold text-white">Explore potential transport savings</h3>
          <p className="text-sm text-slate-400">Illustrative assumptions only, not measured Aetheris Edge performance or a savings guarantee.</p>
          <div className="grid md:grid-cols-2 gap-6 bg-slate-900/50 border border-slate-800 rounded-xl p-6">
            <div className="space-y-5">{[
              {label:"Monthly traffic (TB)",value:volume,set:setVolume,max:100000},
              {label:"Eligible traffic (%)",value:eligible,set:setEligible,max:100},
              {label:"Assumed reduction on eligible traffic (%)",value:reduction,set:setReduction,max:100},
              {label:"Avoidable transport cost ($/TB)",value:rate,set:setRate,max:100000}
            ].map(f=><label key={f.label} className="block text-sm text-slate-300">{f.label}<input type="number" min={0} max={f.max} value={f.value} onChange={e=>f.set(Math.min(f.max,Math.max(0,Number(e.target.value)||0)))} className="block mt-2 w-full rounded border border-slate-700 bg-slate-950 p-3 text-white"/></label>)}</div>
            <div className="bg-cyan-950/30 border border-cyan-800/50 rounded-xl p-6 space-y-5"><p className="text-sm text-cyan-300">Modeled monthly traffic avoided</p><p className="text-4xl font-bold text-white">{saved.toLocaleString("en-US",{maximumFractionDigits:2})} TB</p><p className="text-sm text-cyan-300">Modeled annual gross transport savings</p><p className="text-4xl font-bold text-white">{(saved*rate*12).toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0})}</p><p className="text-xs text-slate-400">Excludes licensing, integration, fixed commitments, protocol overhead and other costs. Actual avoidable costs and net savings require customer validation.</p></div>
          </div>
        </section>

        {/* SECTION 3: ARCHITECTURE */}
        <section id="architecture" className="scroll-mt-36 space-y-8 border-t border-slate-800/80 pt-12">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Architecture</h2>
            <h3 className="text-2xl font-bold text-white mt-1">Conceptual Edge Data Pipeline</h3>
          </div>

          <div className="rounded-2xl border border-cyan-900/60 bg-slate-900/60 p-6 md:p-8"><p className="text-xs uppercase tracking-widest text-cyan-300 mb-6">Conceptual deployment boundary</p><div className="grid grid-cols-1 lg:grid-cols-5 gap-3 items-stretch">{["Existing data sources","Aetheris Edge optimization","Existing network / backhaul","Aetheris Edge reconstruction","Existing applications"].map((v,i)=><div key={v} className={`rounded-xl border p-5 text-center flex flex-col justify-center ${i===1||i===3?"border-cyan-500/60 bg-cyan-950/40":"border-slate-700 bg-slate-950"}`}><span className="text-xs text-cyan-400 mb-2">0{i+1}</span><span className="font-semibold text-sm">{v}</span></div>)}</div><p className="text-xs text-slate-400 mt-5">Data flows from source to destination. Placement, supported records and transport boundaries require customer-specific review.</p></div>
          <div className="rounded-xl border border-slate-800 p-6"><h4 className="text-lg font-bold">Beyond a generic byte compressor</h4><p className="text-sm text-slate-400 mt-3">The design focuses on eligible structured records and their reconstruction at the receiving boundary. A controlled evaluation compares this approach with the customer's existing baseline, including framing, overhead and recovery. No universal advantage over conventional compression is assumed.</p></div>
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
        <section id="cybersecurity" className="scroll-mt-36 space-y-8 border-t border-slate-800/80 pt-12">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Cybersecurity</h2>
            <h3 className="text-2xl font-bold text-white mt-1">Protected Enterprise Qualification Roadmap</h3>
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
        <section id="benchmarks" className="scroll-mt-36 space-y-8 border-t border-slate-800/80 pt-12">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Measurement & observability</h2>
            <h3 className="text-2xl font-bold text-white mt-1">Evaluation Measurement Framework</h3>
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
        <section id="evaluation" className="scroll-mt-36 space-y-8 border-t border-slate-800/80 pt-12">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Technical Evaluation</h2>
            <h3 className="text-2xl font-bold text-white mt-1">Founding Customer Program</h3><p className="text-sm text-slate-400 mt-3">{engagement}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-xl space-y-2">
              <span className="text-xs font-bold text-cyan-400">STEP 01</span>
              <h4 className="text-base font-bold text-white">Technical discovery</h4>
              <p className="text-xs text-slate-400">Define target workload, baseline metrics and authorization prerequisites.</p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-xl space-y-2">
              <span className="text-xs font-bold text-cyan-400">STEP 02</span>
              <h4 className="text-base font-bold text-white">Authorized evaluation</h4>
              <p className="text-xs text-slate-400">Subject to authorization, conduct agreed isolated workload and resilience tests.</p>
            </div>

            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-xl space-y-2">
              <span className="text-xs font-bold text-cyan-400">STEP 03</span>
              <h4 className="text-base font-bold text-white">Reporting & Review</h4>
              <p className="text-xs text-slate-400">Review paired results and determine whether a separate pilot is appropriate.</p>
            </div>
          </div>
        <div className="rounded-xl border border-cyan-800/50 bg-cyan-950/20 p-6"><h4 className="font-bold text-white">Tell us about your workload</h4><p className="text-sm text-slate-400 mt-2">Share your industry, data type, approximate traffic volume and evaluation goals. Please do not send confidential data or credentials.</p><a className="inline-block mt-5 rounded-lg bg-cyan-400 px-5 py-3 text-sm font-bold text-slate-950" href="mailto:nathan@topcovergroup.com?subject=Aetheris%20Edge%20Founding%20Customer%20Inquiry&amp;body=Industry%3A%0AWorkload%20type%3A%0AApproximate%20traffic%3A%0AEvaluation%20goals%3A">Request technical discovery</a></div></section>

        {/* DEDICATED CONTACT SECTION */}
        <section id="contact" className="scroll-mt-36 border-t border-slate-800/80 pt-12 space-y-8">
          <div>
            <h2 className="text-xs font-bold text-cyan-400 uppercase tracking-widest">Start a conversation</h2>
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

import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import ForensicEmblem from '@/components/ForensicEmblem';
import { API_BASE_URL } from '@/lib/api';

export default function HomePage() {
  const [isLightMode, setIsLightMode] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string | null>(null);

  // Sync theme with localStorage
  React.useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('idff_theme');
      if (savedTheme === 'light') {
        setIsLightMode(true);
      } else if (savedTheme === 'dark') {
        setIsLightMode(false);
      }
    } catch (e) {
      // localStorage unavailable in private mode
    }
  }, []);

  const handleToggleTheme = () => {
    const next = !isLightMode;
    setIsLightMode(next);
    try {
      localStorage.setItem('idff_theme', next ? 'light' : 'dark');
    } catch (e) {}
  };

  const toggleAccordion = (id: string) => {
    setActiveAccordion(activeAccordion === id ? null : id);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-200 select-none ${
      isLightMode ? 'bg-[#f8fafc] text-slate-900' : 'bg-[#0a0d14] text-[#f1f5f9]'
    }`}>
      <Head>
        <title>IDFF | Indigenous Digital Forensics Framework — Government of India</title>
        <meta name="description" content="Court-admissible sovereign digital forensics platform with bit-invariant zero-tampering guarantees under BSA 2023 § 63." />
      </Head>

      {/* 1. TOP STATUTORY BANNER */}
      <div className={`h-7 px-4 md:px-8 flex items-center justify-between text-[11px] font-mono tracking-tight border-b transition-colors ${
        isLightMode 
          ? 'bg-slate-900 text-slate-300 border-slate-800' 
          : 'bg-[#05070a] text-slate-400 border-slate-800/80'
      }`}>
        <div className="flex items-center gap-3">
          <span className="font-medium text-slate-200 flex items-center gap-1.5">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-slate-400"></span>
            सत्यमेव जयते | Government of India
          </span>
          <span className="hidden md:inline opacity-30">|</span>
          <span className="hidden md:inline text-slate-400">
            National Cyber Forensics &amp; Admissibility Portal
          </span>
        </div>

        <div className="flex items-center gap-4 text-[10px]">
          <span className="text-slate-300 flex items-center gap-1 font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            AIR-GAP ENCLAVE ACTIVE
          </span>
          <span className="hidden sm:inline opacity-30">|</span>
          <span className="hidden sm:inline text-slate-400">
            BSA 2023 § 63 COMPLIANT
          </span>
        </div>
      </div>

      {/* 2. STICKY MINIMAL NAVBAR */}
      <nav className={`sticky top-0 z-50 h-16 px-4 md:px-8 flex items-center justify-between border-b backdrop-blur-md transition-colors ${
        isLightMode
          ? 'bg-white/90 border-slate-200 shadow-xs'
          : 'bg-[#0a0d14]/90 border-slate-800/80 shadow-black/50'
      }`}>
        <div className="flex items-center gap-3">
          <div className={`p-1.5 rounded-lg border flex items-center justify-center ${
            isLightMode ? 'bg-slate-50 border-slate-200 text-slate-800' : 'bg-slate-900 border-slate-800 text-slate-200'
          }`}>
            <ForensicEmblem className="h-6 w-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs sm:text-sm font-black tracking-wider uppercase font-mono">
              IDFF SOVEREIGN FORENSICS
            </span>
            <span className="text-[10px] font-mono text-slate-500">
              National Informatics &amp; Cryptanalytic Enclave
            </span>
          </div>
        </div>

        {/* Center Nav Links */}
        <div className="hidden lg:flex items-center gap-6 font-mono text-xs">
          <a href="#architecture" className="hover:text-blue-500 transition">Kill-Chain Architecture</a>
          <a href="#phases" className="hover:text-blue-500 transition">6-Phase Workflow</a>
          <a href="#standards" className="hover:text-blue-500 transition">Statutory Standards</a>
          <a 
            href={`${API_BASE_URL}/api/v1/certificate/CR-CYBER-2026-001`} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-blue-500 transition flex items-center gap-1"
          >
            <span>Sec 63 Cert</span>
            <span className="material-symbols-outlined text-[13px]">open_in_new</span>
          </a>
        </div>

        {/* Right CTA & Theme Toggle */}
        <div className="flex items-center gap-3 font-mono">
          <button
            onClick={handleToggleTheme}
            title={isLightMode ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
            className={`p-2 rounded-lg border text-xs transition cursor-pointer flex items-center justify-center ${
              isLightMode 
                ? 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100' 
                : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">
              {isLightMode ? 'dark_mode' : 'light_mode'}
            </span>
          </button>

          <Link
            href="/workbench"
            target="_blank"
            rel="noopener noreferrer"
            title="Launch Investigation Workbench in a new tab"
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-mono text-xs font-bold tracking-wide uppercase transition shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <span>Launch Workbench</span>
            <span className="material-symbols-outlined text-[16px]">open_in_new</span>
          </Link>
        </div>
      </nav>

      {/* 3. MAIN PRODUCT LANDING CONTENT */}
      <main className="flex-1 w-full max-w-[1360px] mx-auto px-4 md:px-8 py-10 flex flex-col gap-20">
        
        {/* SECTION 1: FULL-VIEWPORT HERO */}
        <section className={`relative min-h-[70vh] flex flex-col justify-center items-start p-8 md:p-14 rounded-3xl border overflow-hidden shadow-xl transition-all ${
          isLightMode
            ? 'bg-gradient-to-b from-white via-slate-50 to-slate-100 border-slate-200 shadow-slate-200/50'
            : 'bg-gradient-to-b from-[#10141d] via-[#0b0e14] to-[#07090e] border-[#222a3b] shadow-black/80'
        }`}>
          {/* Subtle SVG Grid Background */}
          <div className="absolute inset-0 pointer-events-none opacity-20 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="home-hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.8" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#home-hero-grid)" />
            </svg>
          </div>

          <div className="relative z-10 max-w-3xl flex flex-col items-start gap-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[11px] font-mono uppercase tracking-wider font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className={isLightMode ? 'text-slate-700' : 'text-slate-300'}>
                National Digital Forensics Portal // Sovereign Admissibility Engine
              </span>
            </div>

            {/* One-Line Value Statement (11 words) */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] max-w-[20ch]">
              Court-admissible digital forensics with mathematical zero-bit tampering guarantees.
            </h1>

            {/* Supporting Sentence */}
            <p className={`text-base sm:text-lg max-w-[55ch] leading-relaxed ${
              isLightMode ? 'text-slate-600' : 'text-slate-400'
            }`}>
              Reconstruct cross-domain breaches across PCAP, EVTX, Indian telecom CDR, and NPCI UPI ledgers under BSA 2023 § 63.
            </p>

            {/* Primary Action Button */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/workbench"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-mono text-xs font-bold tracking-wider uppercase transition-all shadow-lg hover:shadow-blue-500/20 flex items-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                <span>Launch Active Investigation (Case #2026/089)</span>
              </Link>

              <span className={`text-xs font-mono flex items-center gap-1.5 ${
                isLightMode ? 'text-slate-500' : 'text-slate-400'
              }`}>
                <span className="material-symbols-outlined text-emerald-500 text-[18px]">verified</span>
                ISO/IEC 27037:2012 Certified
              </span>
            </div>
          </div>
        </section>

        {/* SECTION 2: STAT / NUMBER METRIC STRIP */}
        <section className={`grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl border transition-colors ${
          isLightMode ? 'bg-white border-slate-200 shadow-sm' : 'bg-[#10141d] border-[#232b3d]'
        }`}>
          <div className="flex flex-col p-2">
            <span className={`text-[10px] font-mono uppercase tracking-wider ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
              Ingested Exhibits
            </span>
            <span className={`text-3xl lg:text-4xl font-black font-mono mt-1 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
              4 / 4
            </span>
            <span className={`text-[11px] mt-0.5 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
              100% Bit-Invariant Sealed
            </span>
          </div>

          <div className="flex flex-col p-2">
            <span className={`text-[10px] font-mono uppercase tracking-wider ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
              ML Flow Fidelity
            </span>
            <span className="text-3xl lg:text-4xl font-black font-mono text-blue-600 dark:text-blue-400 mt-1">
              98.4%
            </span>
            <span className={`text-[11px] mt-0.5 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
              Attributed to APT-IND
            </span>
          </div>

          <div className="flex flex-col p-2">
            <span className={`text-[10px] font-mono uppercase tracking-wider ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
              Stolen Drain Traced
            </span>
            <span className={`text-3xl lg:text-4xl font-black font-mono mt-1 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
              ₹50,000
            </span>
            <span className={`text-[11px] mt-0.5 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
              Mule VPA fraudster99@ybl
            </span>
          </div>

          <div className="flex flex-col p-2">
            <span className={`text-[10px] font-mono uppercase tracking-wider ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
              Custody Standard
            </span>
            <span className={`text-3xl lg:text-4xl font-black font-mono mt-1 ${isLightMode ? 'text-slate-900' : 'text-white'}`}>
              SEC 63
            </span>
            <span className={`text-[11px] mt-0.5 ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
              Bharatiya Sakshya Adhiniyam
            </span>
          </div>
        </section>

        {/* SECTION 3: SPLIT LAYOUT (INCIDENT SYNOPSIS & ARCHITECTURAL VISUAL) */}
        <section id="architecture" className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 md:p-12 rounded-3xl border transition-colors ${
          isLightMode ? 'bg-white border-slate-200 shadow-sm' : 'bg-[#10141d] border-[#232b3d]'
        }`}>
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400">
              INCIDENT ARCHITECTURE // CRIME REGISTER #2026/089
            </span>

            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              How a single spear-phish breached endpoint memory and routed ₹50,000 to mule accounts.
            </h2>

            <p className={`text-sm leading-relaxed ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
              Malicious attachment execution on workstation <strong>JDOE-LAPTOP</strong> dumped active browser banking tokens. An automated headless request triggered immediate funds exfiltration, with simultaneous cellular tower correlation tying suspect phone activity to the breach window.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className={`p-3 rounded-lg border text-xs font-mono ${
                isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#0b0e14] border-[#1e2637]'
              }`}>
                <span className="text-slate-500 block text-[10px]">TIME TO DRAIN:</span>
                <strong className={`text-sm ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>173 Seconds</strong>
              </div>

              <div className={`p-3 rounded-lg border text-xs font-mono ${
                isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#0b0e14] border-[#1e2637]'
              }`}>
                <span className="text-slate-500 block text-[10px]">SECTOR LBA:</span>
                <strong className={`text-sm ${isLightMode ? 'text-slate-900' : 'text-slate-100'}`}>0x00000ED9 - 0x00001026</strong>
              </div>
            </div>
          </div>

          {/* Visual Killchain Diagram */}
          <div className={`lg:col-span-5 p-5 rounded-2xl border flex flex-col gap-3 font-mono text-xs ${
            isLightMode ? 'bg-slate-50 border-slate-200' : 'bg-[#0b0e14] border-[#1e2637]'
          }`}>
            <div className="flex items-center justify-between pb-2 border-b border-inherit text-[10px]">
              <span className="font-bold text-slate-400 uppercase">INLINE KILL-CHAIN GRAPH</span>
              <span className="text-blue-600 dark:text-blue-400 font-semibold">VERIFIED SEQUENCE</span>
            </div>

            <div className="flex flex-col gap-2 relative">
              <div className={`flex items-center gap-3 p-2.5 rounded-lg border ${
                isLightMode ? 'bg-white border-slate-200' : 'bg-[#121622] border-slate-800'
              }`}>
                <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center text-[10px] font-bold">1</span>
                <div>
                  <strong className="block text-[11px]">Spearphish Delivered</strong>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">invoice.pdf.iso → WinEvent 4688</span>
                </div>
              </div>

              <div className={`flex items-center gap-3 p-2.5 rounded-lg border ${
                isLightMode ? 'bg-white border-slate-200' : 'bg-[#121622] border-slate-800'
              }`}>
                <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center text-[10px] font-bold">2</span>
                <div>
                  <strong className="block text-[11px]">Token Injected in Memory</strong>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">PowerShell subprocess dumps cookie</span>
                </div>
              </div>

              <div className={`flex items-center gap-3 p-2.5 rounded-lg border ${
                isLightMode ? 'bg-white border-slate-200' : 'bg-[#121622] border-slate-800'
              }`}>
                <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center text-[10px] font-bold">3</span>
                <div>
                  <strong className="block text-[11px]">C2 Channel Negotiated</strong>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">198.51.100.22 (TLS 1.3 Beacon)</span>
                </div>
              </div>

              <div className={`flex items-center gap-3 p-2.5 rounded-lg border ${
                isLightMode ? 'bg-blue-50/60 border-blue-200' : 'bg-blue-950/20 border-blue-900/50'
              }`}>
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">4</span>
                <div>
                  <strong className="block text-[11px]">Mule Exfiltration</strong>
                  <span className="text-[10px] text-slate-500 dark:text-slate-400">₹50,000 dispatched to fraudster99@ybl</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: 6-STEP WORKFLOW INTERACTIVE CARDS */}
        <section id="phases" className="flex flex-col gap-6">
          <div>
            <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 block mb-1">
              CORE PLATFORM WORKFLOW
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Six disciplined phases from seizure to courtroom admissibility.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                tab: 'ingestion',
                step: '01',
                title: 'Evidence Intake',
                desc: 'Acquire raw bitstreams (E01, PCAP, EVTX, CDR, UPI) with write-blocking and stream-invariant dual hashing.',
                badge: 'Acquisition',
                icon: 'fingerprint'
              },
              {
                tab: 'overview',
                step: '02',
                title: 'Attack Topology',
                desc: 'Correlate hosts, memory execution, C2 IPs, and UPI transfers in the CASE/UCO 2.0 knowledge graph.',
                badge: 'Graph Correlation',
                icon: 'hub'
              },
              {
                tab: 'timeline',
                step: '03',
                title: 'Super-Timeline',
                desc: 'ClickHouse OLAP microsecond chronological playback across network, OS, and banking telemetry.',
                badge: 'Chronology',
                icon: 'reorder'
              },
              {
                tab: 'hypothesis',
                step: '04',
                title: 'Hypothesis Studio',
                desc: 'Formulate and test competing investigator theories against immutable timeline records.',
                badge: 'Bayesian Logic',
                icon: 'science'
              },
              {
                tab: 'media',
                step: '05',
                title: 'AI Media Lab',
                desc: 'Error Level Analysis (ELA) and cryptographic hash verification for suspected deepfake media.',
                badge: 'Verification',
                icon: 'perm_media'
              },
              {
                tab: 'certificate',
                step: '06',
                title: 'Statutory Certification',
                desc: 'Auto-generate Bharatiya Sakshya Adhiniyam (BSA) Section 63 signed compliance certificates.',
                badge: 'Admissibility',
                icon: 'verified'
              }
            ].map((card) => (
              <Link
                key={card.step}
                href={`/workbench?tab=${card.tab}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-6 rounded-2xl border transition-all duration-200 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between group cursor-pointer ${
                  isLightMode
                    ? 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-slate-200'
                    : 'bg-[#10141d] border-[#222a3b] hover:border-blue-500/50 hover:shadow-blue-950/30'
                }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-slate-500">
                      PHASE {card.step}
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${
                      isLightMode ? 'bg-slate-100 text-slate-700 border-slate-200' : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}>
                      {card.badge}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-1">
                    <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 text-[22px]">
                      {card.icon}
                    </span>
                    <h3 className="text-lg font-bold tracking-tight">
                      {card.title}
                    </h3>
                  </div>

                  <p className={`text-xs leading-relaxed ${isLightMode ? 'text-slate-600' : 'text-slate-400'}`}>
                    {card.desc}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-inherit flex items-center justify-between text-xs font-mono font-semibold text-blue-600 dark:text-blue-400">
                  <span>Enter Phase Workspace</span>
                  <span className="material-symbols-outlined text-[16px] group-hover:translate-x-1 transition-transform">
                    arrow_forward
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* SECTION 5: STATUTORY & LEGAL ACCORDION */}
        <section id="standards" className="flex flex-col gap-4">
          <div>
            <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-blue-600 dark:text-blue-400 block mb-1">
              REGULATORY ARCHITECTURE
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Statutory Admissibility &amp; Cryptographic Standards
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {[
              {
                id: 'bsa63',
                title: 'Bharatiya Sakshya Adhiniyam, 2023 — Section 63 (Electronic Evidence)',
                summary: 'Replaces Section 65B of the Indian Evidence Act. Mandates hash integrity, device custody certificates, and examiner attestation.',
                detail: 'IDFF generates self-contained cryptographic certificates embedding SHA-256 and BLAKE3 bitstream digests, write-blocker serial telemetry, and digital examiner signatures with RSA-4096 keys.'
              },
              {
                id: 'iso27037',
                title: 'ISO/IEC 27037:2012 — Digital Evidence Handling Guidelines',
                summary: 'International standard for identification, collection, acquisition, and preservation of digital evidence.',
                detail: 'Every ingested bitstream is processed through write-blocking controllers before dual-stream hashing. Original bitstreams are archived in immutable WORM storage.'
              },
              {
                id: 'caseuco',
                title: 'CASE / UCO 2.0 Forensic Ontology Standard',
                summary: 'Unified Cyber Ontology enabling cross-tool forensic data interchange.',
                detail: 'All extracted observables (Windows Event 4688, PCAP TLS sessions, NPCI FastLog UPI transfers, Airtel cell tower records) map directly to CASE graph schema.'
              }
            ].map((acc) => {
              const isOpen = activeAccordion === acc.id;
              return (
                <div
                  key={acc.id}
                  className={`rounded-xl border transition-all ${
                    isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#222a3b]'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(acc.id)}
                    className="w-full p-4 flex items-center justify-between text-left font-mono text-xs font-bold transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px] text-blue-600 dark:text-blue-400">
                        {isOpen ? 'remove_circle' : 'add_circle'}
                      </span>
                      <span>{acc.title}</span>
                    </span>
                    <span className="material-symbols-outlined text-[18px] text-slate-400">
                      {isOpen ? 'expand_less' : 'expand_more'}
                    </span>
                  </button>

                  <div className={`px-4 pb-4 transition-all ${isOpen ? 'block' : 'hidden'}`}>
                    <p className={`text-xs leading-relaxed mb-2 font-sans ${isLightMode ? 'text-slate-700' : 'text-slate-300'}`}>
                      {acc.summary}
                    </p>
                    <div className={`p-3 rounded-lg border text-[11px] font-mono leading-relaxed ${
                      isLightMode ? 'bg-slate-50 border-slate-200 text-slate-600' : 'bg-[#121620] border-[#232b3d] text-slate-400'
                    }`}>
                      {acc.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 6: STRUCTURED PRODUCT-GRADE FOOTER */}
        <footer className={`pt-10 pb-6 border-t font-mono text-xs transition-colors ${
          isLightMode ? 'border-slate-200 text-slate-600' : 'border-[#1e2637] text-slate-400'
        }`}>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8">
            <div className="flex flex-col gap-2">
              <span className="font-bold font-sans text-sm text-slate-900 dark:text-white uppercase tracking-wider">
                IDFF Sovereign
              </span>
              <p className="text-[11px] leading-relaxed">
                Autonomous digital forensics &amp; court admissibility platform developed for law enforcement agencies and CERT-In.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-bold text-[11px] uppercase tracking-wider text-slate-900 dark:text-white">
                Workbench Workspaces
              </span>
              <Link href="/workbench?tab=ingestion" className="text-left hover:text-blue-500 transition">
                01. Ingestion &amp; Dual Hashes
              </Link>
              <Link href="/workbench?tab=overview" className="text-left hover:text-blue-500 transition">
                02. Attack Topology Graph
              </Link>
              <Link href="/workbench?tab=timeline" className="text-left hover:text-blue-500 transition">
                03. Super-Timeline Engine
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-bold text-[11px] uppercase tracking-wider text-slate-900 dark:text-white">
                Analytical Labs
              </span>
              <Link href="/workbench?tab=hypothesis" className="text-left hover:text-blue-500 transition">
                04. Theory Verification
              </Link>
              <Link href="/workbench?tab=media" className="text-left hover:text-blue-500 transition">
                05. AI Media Forgery Lab
              </Link>
              <Link href="/workbench?tab=certificate" className="text-left hover:text-blue-500 transition">
                06. BSA Sec 63 Dossier
              </Link>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-bold text-[11px] uppercase tracking-wider text-slate-900 dark:text-white">
                Emergency Hotline & Helpdesk
              </span>
              <a href="tel:1930" className="hover:text-cyan-400 transition flex items-center gap-1.5 font-semibold text-emerald-400">
                <span className="material-symbols-outlined text-[15px]">call</span>
                National Cyber Helpline: 1930
              </a>
              <a href="mailto:cyberops@cert-in.org.in" className="hover:text-cyan-400 transition flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[15px]">mail</span>
                cyberops@cert-in.org.in
              </a>
              <span className="text-[10px] text-slate-500">Statutory Standard: BSA 2023 § 63</span>
            </div>
          </div>

          <div className="pt-6 border-t border-inherit flex flex-col sm:flex-row items-center justify-between gap-3 text-[10px]">
            <span>© {new Date().getFullYear()} Indigenous Digital Forensics Framework (IDFF). Government of India Enclave.</span>
            <span className="text-emerald-500 font-bold">AIRGAP SYSTEM STATUS: OPERATIONAL</span>
          </div>
        </footer>

      </main>
    </div>
  );
}
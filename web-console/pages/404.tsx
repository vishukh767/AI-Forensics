import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import ForensicEmblem from '@/components/ForensicEmblem';

export default function Custom404() {
  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col justify-between font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      <Head>
        <title>404 - Docket Not Found | IDFF Sovereign Forensics</title>
        <meta name="description" content="The requested forensic docket or evidence exhibit was not found in the sovereign repository." />
      </Head>

      {/* Top Header */}
      <header className="h-16 px-6 border-b border-slate-800/80 bg-[#0a0d14]/80 backdrop-blur-md flex items-center justify-between select-none">
        <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition">
          <div className="p-1.5 rounded-md border border-slate-800 bg-slate-900 text-slate-300">
            <ForensicEmblem className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs font-bold tracking-wider uppercase font-mono">
              IDFF SOVEREIGN PLATFORM
            </span>
            <span className="text-[10px] font-mono text-slate-500">
              NATIONAL FORENSIC INFRASTRUCTURE
            </span>
          </div>
        </Link>

        <Link
          href="/workbench"
          className="text-xs font-mono font-semibold px-3 py-1.5 rounded-md bg-blue-600 hover:bg-blue-500 text-white transition shadow-xs"
        >
          Open Laboratory Workbench →
        </Link>
      </header>

      {/* 404 Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center max-w-xl mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-[36px]">shield_with_heart</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-400 mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse"></span>
          ERROR CODE: 0x404_DOCKET_NONCE_UNRESOLVED
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-3">
          Forensic Docket Not Found
        </h1>

        <p className="text-sm text-slate-400 leading-relaxed mb-8 font-mono text-center">
          The evidentiary record, exhibit hash, or laboratory route you requested does not exist in the active case enclave or has been restricted under custody isolation protocols.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs">
          <Link
            href="/"
            className="px-4 py-2.5 rounded-lg border border-slate-800 bg-[#0e121a] hover:bg-[#141a26] text-slate-300 font-semibold transition"
          >
            ← Return to Sovereign Portal
          </Link>

          <Link
            href="/workbench"
            className="px-4 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-semibold transition shadow-xs"
          >
            Active Case Workbench (CR-CYBER-2026-001)
          </Link>
        </div>
      </main>

      {/* Statutory Footer */}
      <footer className="h-14 border-t border-slate-800/80 px-6 flex items-center justify-between text-[11px] font-mono text-slate-500 bg-[#0a0d14]">
        <span>सत्यमेव जयते | CERT-In & NCIIPC Aligned</span>
        <span>© {new Date().getFullYear()} IDFF Sovereign Digital Forensics</span>
      </footer>
    </div>
  );
}

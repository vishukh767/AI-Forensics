import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { fetchGraphData, CytoscapeGraph, API_BASE_URL } from '@/lib/api';

import WorkbenchHeader from '@/components/WorkbenchHeader';
import WorkbenchSidebar, { TabType } from '@/components/WorkbenchSidebar';
import ForensicLoader from '@/components/ForensicLoader';
import EvidenceIntakeHub from '@/components/EvidenceIntakeHub';
import AttackTopologyWorkspace from '@/components/AttackTopologyWorkspace';
import SuperTimelineWorkspace from '@/components/SuperTimelineWorkspace';
import HypothesisStudioWorkspace from '@/components/HypothesisStudioWorkspace';
import MediaLab from '@/components/MediaLab';

export default function WorkbenchPage() {
  const router = useRouter();
  const [caseId] = useState('CR-CYBER-2026-001');
  const [isBooting, setIsBooting] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('ingestion');
  const [graphData, setGraphData] = useState<CytoscapeGraph | null>(null);
  const [isLightMode, setIsLightMode] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Sync theme with localStorage
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('idff_theme');
      if (savedTheme === 'light') {
        setIsLightMode(true);
      } else if (savedTheme === 'dark') {
        setIsLightMode(false);
      }
    } catch (e) {}
  }, []);

  const handleToggleTheme = () => {
    const next = !isLightMode;
    setIsLightMode(next);
    try {
      localStorage.setItem('idff_theme', next ? 'light' : 'dark');
    } catch (e) {}
  };

  // Sync tab with query parameter if provided (e.g. /workbench?tab=overview)
  useEffect(() => {
    if (router.isReady && router.query.tab) {
      const qTab = router.query.tab as TabType;
      if (['ingestion', 'overview', 'timeline', 'hypothesis', 'media', 'certificate'].includes(qTab)) {
        setActiveTab(qTab);
      }
    }
  }, [router.isReady, router.query.tab]);

  useEffect(() => {
    let isMounted = true;
    fetchGraphData(caseId)
      .then((data) => {
        if (isMounted) setGraphData(data);
      })
      .catch(() => {
        if (isMounted) {
          setGraphData({
            nodes: [
              { data: { id: "actor:external_attacker", label: "Threat Actor: APT-IND", type: "Attacker" } },
              { data: { id: "email:spearphish_01", label: "Phishing Invoice #991", type: "EmailMessage" } },
              { data: { id: "host:workstation_jdoe", label: "Endpoint: JDOE-LAPTOP", type: "Device" } },
              { data: { id: "file:payload_staged", label: "payload.exe", type: "FileObject" } },
              { data: { id: "net:c2_ip", label: "C2 IP (198.51.100.22)", type: "IPAddress" } },
              { data: { id: "fin:victim_bank", label: "HDFC Account (Victim)", type: "BankAccount" } },
              { data: { id: "fin:mule_vpa", label: "fraudster99@ybl (Mule)", type: "UPIVPA" } },
              { data: { id: "tel:calling_sim", label: "IMSI: 40445... (+91 98110...)", type: "TelecomSIM" } }
            ],
            edges: [
              { data: { id: "e1", source: "actor:external_attacker", target: "email:spearphish_01", label: "T1566.001", tactic: "Initial Access" } },
              { data: { id: "e2", source: "email:spearphish_01", target: "host:workstation_jdoe", label: "T1059.001", tactic: "Execution" } },
              { data: { id: "e3", source: "host:workstation_jdoe", target: "file:payload_staged", label: "T1547.001", tactic: "Persistence" } },
              { data: { id: "e4", source: "file:payload_staged", target: "net:c2_ip", label: "T1048.003", tactic: "Exfiltration" } },
              { data: { id: "e5", source: "file:payload_staged", target: "fin:victim_bank", label: "CREDENTIAL_THEFT", tactic: "Credential Access" } },
              { data: { id: "e6", source: "fin:victim_bank", target: "fin:mule_vpa", label: "UPI_TRANSFER", tactic: "Impact" } },
              { data: { id: "e7", source: "tel:calling_sim", target: "actor:external_attacker", label: "TELECOM_COORD", tactic: "Command and Control" } }
            ]
          });
        }
      });
    return () => {
      isMounted = false;
    };
  }, [caseId]);

  const handleNodeSelect = (nodeLabel: string) => {
    console.log('Selected forensic node:', nodeLabel);
  };

  if (isBooting) {
    return (
      <>
        <Head>
          <title>IDFF Sovereign Forensics - Authenticating Workbench</title>
        </Head>
        <ForensicLoader
          caseId={caseId}
          isLightMode={isLightMode}
          onComplete={() => setIsBooting(false)}
        />
      </>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col font-sans antialiased select-none overflow-x-hidden transition-colors duration-200 ${
      isLightMode ? 'bg-[#f8fafc] text-slate-900' : 'bg-[#0b0e14] text-[#f1f5f9]'
    }`}>
      <Head>
        <title>IDFF Forensic Investigation Workbench | Docket #{caseId}</title>
        <meta name="description" content="AI-powered sovereign digital forensics and court admissibility workbench under Bharatiya Sakshya Adhiniyam Sec 63." />
      </Head>

      {/* Top Header with National Bar, Theme Toggle & Back to Portal link */}
      <WorkbenchHeader
        caseId={caseId}
        isLightMode={isLightMode}
        onToggleTheme={handleToggleTheme}
        onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      />

      {/* Left Sidebar Navigation */}
      <WorkbenchSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isLightMode={isLightMode}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content Area: Responsive pl-0 on mobile, md:pl-64 or md:pl-16 on desktop */}
      <div className={`pt-20 min-h-screen overflow-x-hidden transition-all duration-300 pl-0 ${isSidebarCollapsed ? 'md:pl-16' : 'md:pl-64'}`}>
        <main className="p-3 sm:p-5 md:p-6 max-w-[1720px] mx-auto w-full">
          {/* TAB 1: EVIDENCE INTAKE & DUAL HASHES */}
          {activeTab === 'ingestion' && (
            <EvidenceIntakeHub 
              caseId={caseId} 
              isLightMode={isLightMode}
            />
          )}

          {/* TAB 2: ATTACK TOPOLOGY & COPILOT */}
          {activeTab === 'overview' && (
            <AttackTopologyWorkspace
              caseId={caseId}
              graphData={graphData}
              onSelectNode={handleNodeSelect}
              isLightMode={isLightMode}
            />
          )}

          {/* TAB 3: SUPER-TIMELINE ENGINE */}
          {activeTab === 'timeline' && (
            <SuperTimelineWorkspace 
              caseId={caseId} 
              isLightMode={isLightMode}
            />
          )}

          {/* TAB 4: HYPOTHESIS EVALUATION STUDIO */}
          {activeTab === 'hypothesis' && (
            <HypothesisStudioWorkspace 
              caseId={caseId} 
              isLightMode={isLightMode}
            />
          )}

          {/* TAB 5: AI MEDIA FORGERY LAB */}
          {activeTab === 'media' && (
            <MediaLab isLightMode={isLightMode} />
          )}

          {/* TAB 6: BSA SECTION 63 COURT CERTIFICATE */}
          {activeTab === 'certificate' && (
            <div className={`p-6 rounded-xl border transition-colors shadow-sm flex flex-col h-[calc(100vh-130px)] ${
              isLightMode ? 'bg-white border-slate-200' : 'bg-[#10141d] border-[#232b3d]'
            }`}>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-inherit mb-4 shrink-0">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg border flex items-center justify-center ${
                    isLightMode 
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800' 
                      : 'bg-[#0f2818] border-[#1f5933] text-emerald-400'
                  }`}>
                    <span className="material-symbols-outlined text-[20px]">verified</span>
                  </div>
                  <div>
                    <h2 className="text-sm font-bold tracking-tight">
                      Bharatiya Sakshya Adhiniyam (BSA) Section 63 Statutory Certificate
                    </h2>
                    <p className={`text-xs ${isLightMode ? 'text-slate-500' : 'text-slate-400'}`}>
                      Legally certified electronic record admissibility declaration sealed with RSA-4096 examiner signature.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <a
                    href={`${API_BASE_URL}/api/v1/report/pdf/${caseId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
                    <span>Download Signed PDF</span>
                  </a>
                  <a
                    href={`${API_BASE_URL}/api/v1/certificate/${caseId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-md flex items-center gap-1.5 transition shadow-xs cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">print</span>
                    <span>Print Official Cert</span>
                  </a>
                </div>
              </div>

              <div className={`w-full rounded-lg overflow-hidden border flex-1 shadow-inner ${
                isLightMode ? 'bg-slate-100 border-slate-300' : 'bg-white border-[#232b3d]'
              }`}>
                <iframe
                  src={`${API_BASE_URL}/api/v1/certificate/${caseId}`}
                  className="w-full h-full border-none"
                  title="BSA Certificate Preview"
                />
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

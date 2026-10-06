import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { fetchGraphData, CytoscapeGraph } from '@/lib/api';

import WorkbenchHeader from '@/components/WorkbenchHeader';
import WorkbenchSidebar, { TabType } from '@/components/WorkbenchSidebar';
import ForensicLoader from '@/components/ForensicLoader';
import AttackTopologyWorkspace from '@/components/AttackTopologyWorkspace';
import EvidenceIntakeHub from '@/components/EvidenceIntakeHub';
import SuperTimelineWorkspace from '@/components/SuperTimelineWorkspace';
import HypothesisStudioWorkspace from '@/components/HypothesisStudioWorkspace';
import MediaLab from '@/components/MediaLab';

import ForensicHeroBanner from '@/components/ForensicHeroBanner';
import GuidedDemoBar from '@/components/GuidedDemoBar';
import CaseOverviewWorkspace from '@/components/CaseOverviewWorkspace';
import { OperationsOverviewView } from '@/components/OperationsOverviewView';
import { SuperTimelineView } from '@/components/SuperTimelineView';
import { ActiveModule, Exhibit } from '@/types/forensics';

export default function Dashboard() {
  const [caseId] = useState('CR-CYBER-2026-001');
  const [isBooting, setIsBooting] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('brief');
  const [graphData, setGraphData] = useState<CytoscapeGraph | null>(null);
  const [isLightMode, setIsLightMode] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  useEffect(() => {
    let isMounted = true;
    fetchGraphData(caseId)
      .then((data) => {
        if (isMounted) setGraphData(data);
      })
      .catch((err) => {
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
    // Can trigger extra queries if needed
    console.log('Node selected:', nodeLabel);
  };

  if (isBooting) {
    return (
      <>
        <Head>
          <title>IDFF Sovereign Forensics - Authenticating</title>
        </Head>
        <ForensicLoader
          caseId={caseId}
          onComplete={(demoRequested: boolean) => {
            setIsDemoMode(demoRequested);
            setIsBooting(false);
          }}
        />
      </>
    );
  }

  return (
    <div className={`min-h-screen flex flex-col font-['Geist'] antialiased select-none transition-colors duration-200 ${
      isLightMode ? 'bg-[#f8fafc] text-slate-900' : 'bg-[#0b0e14] text-[#f1f5f9]'
    }`}>
      <Head>
        <title>IDFF Sovereign Forensics Investigation Workbench</title>
      </Head>

      {/* Top Header with Theme Toggle */}
      <WorkbenchHeader
        caseId={caseId}
        isLightMode={isLightMode}
        onToggleTheme={() => setIsLightMode(!isLightMode)}
      />

      {/* Left Sidebar Navigation */}
      <WorkbenchSidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isLightMode={isLightMode}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
      />

      {/* Main Content Area (dynamically offset by sidebar width) */}
      <div className={`pt-14 min-h-screen transition-all duration-300 ${isSidebarCollapsed ? 'pl-16' : 'pl-64'}`}>
        <main className="p-6 max-w-[1720px] mx-auto w-full">
          {/* TAB 0: CASE OVERVIEW & MISSION BRIEF */}
          {activeTab === 'brief' && (
            <div className="w-full py-2 animate-in fade-in duration-300">
              {isLightMode ? (
                /* Light Mode: Stitch Operations Overview Paper Monograph */
                <OperationsOverviewView
                  onNavigate={(mod: ActiveModule) => {
                    if (mod === 'spectrogram') setActiveTab('timeline');
                    else if (mod === 'evidence') setActiveTab('ingestion');
                    else if (mod === 'attack-graph') setActiveTab('overview');
                    else if (mod === 'hypothesis') setActiveTab('hypothesis');
                    else if (mod === 'certificates') setActiveTab('certificate');
                    else setActiveTab('brief');
                  }}
                  onOpenDocketPDF={() => setActiveTab('certificate')}
                  onOpenIngestModal={() => setActiveTab('ingestion')}
                />
              ) : (
                /* Dark Mode: Pure Alexandria Archival Dossier (No Light Elements) */
                <CaseOverviewWorkspace caseId={caseId} onNavigate={(tab) => setActiveTab(tab)} />
              )}
            </div>
          )}

          {/* TAB 1: ATTACK TOPOLOGY & COPILOT */}
          {activeTab === 'overview' && (
            <AttackTopologyWorkspace
              caseId={caseId}
              graphData={graphData}
              onSelectNode={handleNodeSelect}
            />
          )}

          {/* TAB 2: EVIDENCE INTAKE & DUAL HASHES */}
          {activeTab === 'ingestion' && (
            <EvidenceIntakeHub caseId={caseId} />
          )}

          {/* TAB 3: SUPER-TIMELINE ENGINE */}
          {activeTab === 'timeline' && (
            <div className="w-full py-2 animate-in fade-in duration-300">
              {isLightMode ? (
                /* Light Mode: Stitch Spectrogram View */
                <SuperTimelineView
                  searchQuery=""
                  onNavigate={(mod: ActiveModule) => {
                    if (mod === 'overview') setActiveTab('brief');
                    else if (mod === 'evidence') setActiveTab('ingestion');
                    else if (mod === 'attack-graph') setActiveTab('overview');
                    else if (mod === 'hypothesis') setActiveTab('hypothesis');
                    else if (mod === 'certificates') setActiveTab('certificate');
                    else setActiveTab('timeline');
                  }}
                  onOpenVolatiles={() => {}}
                  onLinkHypothesis={() => {}}
                />
              ) : (
                /* Dark Mode: Pure Alexandria Super-Timeline (No Light Elements) */
                <SuperTimelineWorkspace caseId={caseId} />
              )}
            </div>
          )}

          {/* TAB 4: HYPOTHESIS EVALUATION STUDIO */}
          {activeTab === 'hypothesis' && (
            <HypothesisStudioWorkspace caseId={caseId} />
          )}

          {/* TAB 5: AI MEDIA FORGERY LAB */}
          {activeTab === 'media' && (
            <div className="max-w-4xl mx-auto py-2 animate-in fade-in duration-300">
              <div className="bg-[#181b25] p-4 rounded-xl border border-[#3c494c]/20 shadow-xl mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-[#8aebff] text-[20px]">perm_media</span>
                  <h2 className="text-sm font-semibold text-[#dfe2ef]">AI Media Forgery & ELA Heatmap Lab</h2>
                </div>
                <p className="text-xs text-[#bbc9cd] font-mono">
                  Upload target document images or photo exhibits to generate Error Level Analysis (ELA) compression residual heatmaps.
                </p>
              </div>
              <MediaLab />
            </div>
          )}

          {/* TAB 6: BSA SECTION 63 COURT CERTIFICATE */}
          {activeTab === 'certificate' && (
            <div className="max-w-5xl mx-auto py-2 flex flex-col h-[calc(100vh-100px)] animate-in fade-in duration-300">
              <div className="bg-[#181b25] p-4 rounded-xl border border-[#3c494c]/20 shadow-md flex items-center justify-between mb-3 shrink-0">
                <div className="flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-[#45dfa4] text-[22px]">verified</span>
                  <div>
                    <h2 className="text-sm font-semibold text-[#dfe2ef]">
                      Bharatiya Sakshya Adhiniyam (BSA) Section 63 Statutory Certificate
                    </h2>
                    <p className="text-[11px] text-[#bbc9cd] font-mono">
                      Legally certified electronic record admissibility declaration with cryptographic root seal.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`http://127.0.0.1:8080/api/v1/report/pdf/${caseId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-[#22d3ee] hover:bg-[#8aebff] text-[#00363e] font-mono text-xs font-bold rounded-lg flex items-center gap-1.5 transition shadow"
                  >
                    <span className="material-symbols-outlined text-[16px]">picture_as_pdf</span>
                    Download Court PDF
                  </a>
                  <a
                    href={`http://127.0.0.1:8080/api/v1/certificate/${caseId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-[#45dfa4] hover:bg-[#68fcbf] text-[#003825] font-mono text-xs font-bold rounded-lg flex items-center gap-1.5 transition"
                  >
                    <span className="material-symbols-outlined text-[16px]">print</span>
                    Print Official Cert
                  </a>
                </div>
              </div>

              <div className="w-full bg-white rounded-xl shadow-2xl overflow-hidden border border-[#3c494c]/40 flex-1">
                <iframe
                  src={`http://127.0.0.1:8080/api/v1/certificate/${caseId}`}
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
import React from 'react';

export type TabType = 'brief' | 'overview' | 'ingestion' | 'timeline' | 'hypothesis' | 'media' | 'certificate';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  isLightMode?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

export default function WorkbenchSidebar({
  activeTab,
  setActiveTab,
  isLightMode = false,
  isCollapsed = false,
  onToggleCollapse,
}: SidebarProps) {
  const navItems: Array<{ id: TabType; label: string; icon: string; code: string }> = [
    { id: 'brief', label: 'Case Brief & Protocol', icon: 'description', code: 'NEXUS' },
    { id: 'ingestion', label: '1. Evidence Ingestion & Hashes', icon: 'fingerprint', code: 'CUSTODY' },
    { id: 'overview', label: '2. Attack Topology Graph', icon: 'hub', code: 'GRAPH' },
    { id: 'timeline', label: '3. Super-Timeline Engine', icon: 'reorder', code: 'RECORD' },
    { id: 'hypothesis', label: 'Hypothesis Verification', icon: 'science', code: 'THEORY' },
    { id: 'media', label: 'AI Media Forgery Lab', icon: 'perm_media', code: 'MEDIA' },
    { id: 'certificate', label: '4. BSA Sec 63 Certification', icon: 'verified', code: 'CERT' },
  ];

  return (
    <aside
      className={`fixed left-0 top-14 bottom-0 border-r z-40 flex flex-col justify-between py-3 select-none transition-all duration-300 ${
        isCollapsed ? 'w-16 px-1.5' : 'w-64 px-2.5'
      } ${
        isLightMode
          ? 'bg-white border-slate-200 text-slate-800'
          : 'bg-[#0e121a] border-[#232b3d] text-[#f1f5f9]'
      }`}
    >
      <div className="flex flex-col gap-1">
        {/* Header / Collapse Bar */}
        <div
          className={`pb-2 mb-1 border-b flex items-center justify-between text-[10px] font-mono ${
            isCollapsed ? 'px-1 justify-center' : 'px-2 justify-between'
          } ${
            isLightMode ? 'border-slate-200 text-slate-500' : 'border-[#1e2637] text-[#94a3b8]'
          }`}
        >
          {!isCollapsed && (
            <span className={`flex items-center gap-1.5 font-semibold ${isLightMode ? 'text-blue-700' : 'text-[#fbbf24]'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isLightMode ? 'bg-blue-600' : 'bg-[#f59e0b]'}`}></span>
              {isLightMode ? 'LAB MODULES' : 'ARCHIVE MODULES'}
            </span>
          )}

          {/* Minimize / Expand Toggle Button */}
          {onToggleCollapse && (
            <button
              onClick={onToggleCollapse}
              title={isCollapsed ? 'Expand sidebar (Ctrl+B)' : 'Minimize sidebar'}
              className={`p-1 rounded-md transition cursor-pointer flex items-center justify-center ${
                isLightMode
                  ? 'hover:bg-slate-100 text-slate-600'
                  : 'hover:bg-[#1a2233] text-[#94a3b8] hover:text-[#f1f5f9]'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {isCollapsed ? 'menu_open' : 'menu'}
              </span>
            </button>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={isCollapsed ? item.label : undefined}
                className={`flex items-center rounded-md text-xs font-mono transition-all text-left cursor-pointer ${
                  isCollapsed ? 'justify-center p-2' : 'justify-between px-3 py-2'
                } ${
                  isActive
                    ? isLightMode
                      ? 'bg-blue-50 text-blue-800 border-l-2 border-blue-700 font-semibold shadow-2xs'
                      : 'bg-[#182030] text-[#60a5fa] border-l-2 border-[#3b82f6] font-semibold shadow-sm'
                    : isLightMode
                      ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      : 'text-[#94a3b8] hover:text-[#f1f5f9] hover:bg-[#161c28]/70'
                }`}
              >
                <div className={`flex items-center gap-2.5 min-w-0 ${isCollapsed ? 'justify-center' : ''}`}>
                  <span
                    className={`material-symbols-outlined text-[18px] shrink-0 ${
                      isActive
                        ? isLightMode ? 'text-blue-700' : 'text-[#60a5fa]'
                        : isLightMode ? 'text-slate-400' : 'text-[#64748b]'
                    }`}
                  >
                    {item.icon}
                  </span>
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </div>

                {!isCollapsed && (
                  <span
                    className={`text-[9px] font-mono ml-2 shrink-0 ${
                      isActive
                        ? isLightMode ? 'text-blue-700 font-bold' : 'text-[#fbbf24]'
                        : isLightMode ? 'text-slate-400' : 'text-[#475569]'
                    }`}
                  >
                    {item.code}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer / Telemetry Pod */}
      {isCollapsed ? (
        <div className="flex flex-col items-center py-2 border-t border-slate-700/30 gap-2">
          <span
            title="HW Write-Block: Engaged"
            className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-xs"
          />
          <button
            onClick={onToggleCollapse}
            title="Expand Sidebar"
            className="p-1 rounded text-slate-500 hover:text-slate-300"
          >
            <span className="material-symbols-outlined text-[16px]">chevron_right</span>
          </button>
        </div>
      ) : (
        <div
          className={`p-3 rounded-md border flex flex-col gap-1.5 font-mono text-[10px] ${
            isLightMode
              ? 'bg-slate-50 border-slate-200 text-slate-600'
              : 'bg-[#141824] border-[#232b3d] text-[#94a3b8]'
          }`}
        >
          <div className="flex items-center justify-between">
            <span>WRITE BLOCKER:</span>
            <span className="text-emerald-600 font-bold">HARDWARE SEALED</span>
          </div>
          <div className="flex items-center justify-between">
            <span>STREAM HASH:</span>
            <span className={isLightMode ? 'text-blue-700 font-bold' : 'text-[#60a5fa] font-bold'}>
              SHA256+BLAKE3 MATCH
            </span>
          </div>
          <div
            className={`flex items-center justify-between pt-1.5 border-t ${
              isLightMode ? 'border-slate-200' : 'border-[#1e2637]'
            }`}
          >
            <span>CUSTODY STANDARD:</span>
            <span className={isLightMode ? 'text-slate-900 font-semibold' : 'text-[#fbbf24] font-semibold'}>
              BSA 2023 § 63
            </span>
          </div>
        </div>
      )}
    </aside>
  );
}

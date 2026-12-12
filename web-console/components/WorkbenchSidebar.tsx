import React from 'react';

export type TabType = 'ingestion' | 'overview' | 'timeline' | 'hypothesis' | 'media' | 'certificate';

interface SidebarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  isLightMode?: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export default function WorkbenchSidebar({
  activeTab,
  setActiveTab,
  isLightMode = false,
  isCollapsed = false,
  onToggleCollapse,
  isMobileOpen = false,
  onCloseMobile,
}: SidebarProps) {
  const navItems: Array<{ id: TabType; label: string; icon: string; badge: string; stepNumber: string }> = [
    { id: 'ingestion', label: 'Evidence Intake & Hashes', icon: 'fingerprint', badge: 'ACQUIRE', stepNumber: '01' },
    { id: 'overview', label: 'Attack Topology & Graph', icon: 'hub', badge: 'CORRELATE', stepNumber: '02' },
    { id: 'timeline', label: 'Super-Timeline Engine', icon: 'reorder', badge: 'REPLAY', stepNumber: '03' },
    { id: 'hypothesis', label: 'Hypothesis Verification', icon: 'science', badge: 'VALIDATE', stepNumber: '04' },
    { id: 'media', label: 'AI Media Forgery Lab', icon: 'perm_media', badge: 'AUTHENTICATE', stepNumber: '05' },
    { id: 'certificate', label: 'BSA Sec 63 Certification', icon: 'verified', badge: 'COURT ADMISSIBLE', stepNumber: '06' },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isMobileOpen && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-xs transition-opacity"
        />
      )}

      <aside
        className={`fixed top-20 bottom-0 border-r z-50 md:z-40 flex flex-col justify-between py-3 select-none transition-all duration-300 ${
          // Desktop positioning and width
          isCollapsed ? 'md:w-16 md:px-1.5' : 'md:w-64 md:px-2.5'
        } ${
          // Mobile drawer slide-in
          isMobileOpen ? 'left-0 w-72 px-3 shadow-2xl' : '-left-full md:left-0'
        } ${
          isLightMode
            ? 'bg-slate-50/95 md:bg-slate-50/50 border-slate-200 text-slate-800'
            : 'bg-[#0a0d14]/95 md:bg-[#0a0d14] border-slate-800/80 text-slate-300'
        }`}
      >
        <div className="flex flex-col gap-1.5">
          {/* Navigation Category Label & Close Button */}
          <div
            className={`pb-2 mb-1 border-b flex items-center justify-between text-[10px] font-mono ${
              isCollapsed ? 'px-1 justify-center' : 'px-2 justify-between'
            } ${
              isLightMode ? 'border-slate-200 text-slate-500' : 'border-slate-800 text-slate-400'
            }`}
          >
            {(!isCollapsed || isMobileOpen) && (
              <span className="flex items-center gap-1.5 font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                INVESTIGATION PHASES
              </span>
            )}

            {/* Mobile Close Button */}
            {onCloseMobile && (
              <button
                onClick={onCloseMobile}
                className="md:hidden p-1 rounded-md text-slate-400 hover:text-slate-100 transition"
                title="Close Navigation"
              >
                <span className="material-symbols-outlined text-[18px]">close</span>
              </button>
            )}

            {/* Desktop Collapse Toggle */}
            {onToggleCollapse && (
              <button
                onClick={onToggleCollapse}
                title={isCollapsed ? 'Expand sidebar' : 'Minimize sidebar'}
                className="hidden md:flex p-1 rounded-md transition cursor-pointer items-center justify-center text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {isCollapsed ? 'menu_open' : 'menu'}
                </span>
              </button>
            )}
          </div>

          {/* Navigation Tabs */}
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  title={isCollapsed && !isMobileOpen ? item.label : undefined}
                  className={`flex items-center gap-2.5 rounded-lg transition-all text-left font-mono cursor-pointer ${
                    isCollapsed && !isMobileOpen ? 'px-2 py-2 justify-center' : 'px-3 py-2 justify-between'
                  } ${
                    isActive
                      ? isLightMode
                        ? 'bg-blue-600 text-white font-bold shadow-xs'
                        : 'bg-blue-600 text-white font-bold shadow-xs'
                      : isLightMode
                      ? 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium'
                      : 'text-slate-400 hover:bg-[#141a26] hover:text-slate-200 font-medium'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="material-symbols-outlined text-[18px] shrink-0">
                      {item.icon}
                    </span>
                    {(!isCollapsed || isMobileOpen) && (
                      <span className="text-xs truncate font-['Geist'] tracking-tight">
                        {item.label}
                      </span>
                    )}
                  </div>

                  {(!isCollapsed || isMobileOpen) && (
                    <span className={`text-[9px] px-1.5 py-0.2 rounded font-bold uppercase shrink-0 ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : isLightMode
                        ? 'bg-slate-200/60 text-slate-600'
                        : 'bg-[#182030] text-slate-400'
                    }`}>
                      {item.stepNumber}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer info in sidebar */}
        {(!isCollapsed || isMobileOpen) && (
          <div className={`p-2.5 rounded-lg border text-[10px] font-mono flex flex-col gap-1 ${
            isLightMode 
              ? 'bg-slate-100/60 border-slate-200 text-slate-500' 
              : 'bg-[#0f1420] border-slate-800 text-slate-500'
          }`}>
            <div className="flex items-center justify-between text-slate-400">
              <span>STATUTORY ENCLAVE</span>
              <span className="text-emerald-500 font-bold">AIR-GAPPED</span>
            </div>
            <span>BSA 2023 § 63 Sub-Clause 4</span>
          </div>
        )}
      </aside>
    </>
  );
}

import React, { useState } from 'react';
import { Exhibit } from '../types/forensics';

interface VolatilesModalProps {
  exhibit: Exhibit | null;
  onClose: () => void;
}

export const VolatilesModal: React.FC<VolatilesModalProps> = ({ exhibit, onClose }) => {
  const [filterStr, setFilterStr] = useState('powershell');
  const [copiedHex, setCopiedHex] = useState(false);

  // Hex dump lines around buffer 0x7FFE0044
  const hexLines = [
    { offset: '0x7FFE0000', hex: '4D 5A 90 00 03 00 00 00 04 00 00 00 FF FF 00 00', ascii: 'MZ..............' },
    { offset: '0x7FFE0010', hex: 'B8 00 00 00 00 00 00 00 40 00 00 00 00 00 00 00', ascii: '........@.......' },
    { offset: '0x7FFE0020', hex: '00 00 00 00 00 00 00 00 00 00 00 00 00 00 00 00', ascii: '................' },
    { offset: '0x7FFE0030', hex: '70 6F 77 65 72 73 68 65 6C 6C 2E 65 78 65 00 00', ascii: 'powershell.exe..' },
    { offset: '0x7FFE0040', hex: '48 83 EC 28 48 8B 05 91 20 00 00 48 85 C0 74 12', ascii: 'H..(H... ..H..t.' },
    { offset: '0x7FFE0050', hex: '4D 69 6E 69 44 75 6D 70 57 72 69 74 65 44 75 6D', ascii: 'MiniDumpWriteDum' },
    { offset: '0x7FFE0060', hex: '70 00 6C 73 61 73 73 2E 65 78 65 00 00 00 00 00', ascii: 'p.lsass.exe.....' },
    { offset: '0x7FFE0070', hex: '31 38 35 2E 32 32 30 2E 31 30 31 2E 34 34 3A 38', ascii: '185.220.101.44:8' },
    { offset: '0x7FFE0080', hex: '34 34 33 00 74 65 6C 65 6D 65 74 72 79 2E 67 6F', ascii: '443.telemetry.go' },
    { offset: '0x7FFE0090', hex: '76 2E 69 6E 2E 63 64 6E 00 00 00 00 00 00 00 00', ascii: 'v.in.cdn........' },
  ];

  const handleCopy = () => {
    const raw = hexLines.map((l) => `${l.offset}  ${l.hex}  |${l.ascii}|`).join('\n');
    navigator.clipboard.writeText(raw);
    setCopiedHex(true);
    setTimeout(() => setCopiedHex(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white rounded border border-slate-300 shadow-2xl max-w-3xl w-full flex flex-col max-h-[90vh] overflow-hidden">
        {/* Modal Header */}
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-blue-700 text-[20px]">memory</span>
            <div>
              <h3 className="font-serif font-bold text-sm text-slate-900">
                Volatiles RAM Dump Inspector (Buffer 0x7FFE0044 [RWX])
              </h3>
              <div className="text-[10px] font-mono text-slate-500">
                Source: <span className="text-slate-700 font-semibold">memdump_dc01_volatiles.raw (64 GB)</span> • Target: {exhibit?.id || '#EV-03'}
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center rounded text-slate-400 hover:text-slate-800 hover:bg-slate-200 transition cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        {/* Search & Actions */}
        <div className="px-5 py-2.5 bg-slate-100/70 border-b border-slate-200 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-slate-500 text-[11px]">Filter Strings:</span>
            <input
              type="text"
              value={filterStr}
              onChange={(e) => setFilterStr(e.target.value)}
              placeholder="e.g. powershell, lsass, 185.220..."
              className="h-7 px-2 bg-white border border-slate-300 rounded text-xs text-slate-800 w-48 focus:outline-none focus:border-blue-700"
            />
          </div>

          <button
            onClick={handleCopy}
            className="h-7 px-2.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 rounded text-xs font-medium flex items-center gap-1 transition cursor-pointer shadow-2xs"
          >
            <span className="material-symbols-outlined text-[13px]">
              {copiedHex ? 'check' : 'content_copy'}
            </span>
            {copiedHex ? 'Copied' : 'Copy Hex Dump'}
          </button>
        </div>

        {/* Hex Viewer */}
        <div className="p-4 bg-slate-950 text-slate-200 font-mono text-xs leading-relaxed overflow-x-auto select-all">
          <div className="text-slate-500 text-[11px] pb-1 border-b border-slate-800 mb-2">
            OFFSET       00 01 02 03 04 05 06 07 08 09 0A 0B 0C 0D 0E 0F  ASCII
          </div>
          {hexLines.map((line) => {
            const isMatch = filterStr && line.ascii.toLowerCase().includes(filterStr.toLowerCase());
            return (
              <div
                key={line.offset}
                className={`py-0.5 flex gap-4 ${isMatch ? 'bg-blue-900/50 text-amber-300 font-bold' : ''}`}
              >
                <span className="text-slate-500 select-none">{line.offset}</span>
                <span className="text-blue-300">{line.hex}</span>
                <span className="text-emerald-400">|{line.ascii}|</span>
              </div>
            );
          })}
        </div>

        {/* Footer Note */}
        <div className="px-5 py-3 border-t border-slate-200 flex items-center justify-between text-xs font-mono text-slate-500 bg-slate-50">
          <span>Injected Shellcode Page: RWX Permissions Detected (MITRE T1055)</span>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-slate-900 text-white rounded hover:bg-slate-800 transition cursor-pointer text-xs"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};

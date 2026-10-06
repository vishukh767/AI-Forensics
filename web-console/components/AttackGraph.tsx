import React, { useEffect, useRef } from 'react';
import cytoscape from 'cytoscape';
import { CytoscapeGraph } from '@/lib/api';

interface Props {
  graphData: CytoscapeGraph | null;
  onNodeSelect?: (nodeLabel: string, nodeType: string) => void;
}

export default function AttackGraph({ graphData, onNodeSelect }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cyRef = useRef<cytoscape.Core | null>(null);

  useEffect(() => {
    if (!containerRef.current || !graphData || !graphData.nodes.length) return;

    if (cyRef.current) {
      cyRef.current.destroy();
    }

    const elements = [
      ...graphData.nodes.map((n) => ({
        group: 'nodes' as const,
        data: {
          id: String(n.data.id),
          label: String(n.data.label || n.data.id),
          type: n.data.type || 'Entity',
        },
      })),
      ...graphData.edges.map((e, idx) => ({
        group: 'edges' as const,
        data: {
          id: e.data.id || `e_${idx}`,
          source: String(e.data.source),
          target: String(e.data.target),
          label: String(e.data.label || 'SYNAPTIC_LINK'),
        },
      })),
    ];

    const cy = cytoscape({
      container: containerRef.current,
      elements: elements,
      boxSelectionEnabled: false,
      autounselectify: false,
      style: [
        {
          selector: 'node',
          style: {
            'background-color': '#082f49',
            'label': 'data(label)',
            'color': '#e0f2fe',
            'font-size': '11px',
            'font-family': 'Geist, sans-serif',
            'text-valign': 'bottom',
            'text-margin-y': 8,
            'border-width': 2,
            'border-color': '#38bdf8',
            'width': 44,
            'height': 44,
          },
        },
        {
          selector: 'node[type = "Attacker"]',
          style: {
            'background-color': '#4c0519',
            'border-color': '#f43f5e',
          },
        },
        {
          selector: 'node[type = "BankAccount"], node[type = "UPIVPA"]',
          style: {
            'background-color': '#451a03',
            'border-color': '#f59e0b',
          },
        },
        {
          selector: 'node[type = "Device"]',
          style: {
            'background-color': '#042f2e',
            'border-color': '#2dd4bf',
          },
        },
        {
          selector: 'node[type = "TelecomSIM"]',
          style: {
            'background-color': '#3b0764',
            'border-color': '#c084fc',
          },
        },
        {
          selector: 'node:selected',
          style: {
            'background-color': '#06b6d4',
            'border-color': '#ffffff',
            'border-width': 3,
            'width': 50,
            'height': 50,
          },
        },
        {
          selector: 'edge',
          style: {
            'width': 2,
            'line-color': 'rgba(56, 189, 248, 0.4)',
            'target-arrow-color': '#2dd4bf',
            'target-arrow-shape': 'triangle',
            'curve-style': 'bezier',
            'label': 'data(label)',
            'font-size': '9px',
            'font-family': 'JetBrains Mono, monospace',
            'color': '#7dd3fc',
            'text-rotation': 'autorotate',
            'text-background-opacity': 0.9,
            'text-background-color': '#070f26',
            'text-background-padding': '3px',
          },
        },
      ],
      layout: {
        name: 'circle',
        padding: 50,
      },
    });

    cy.on('tap', 'node', (evt) => {
      const node = evt.target;
      const label = node.data('label') || node.data('id');
      const type = node.data('type') || 'Unknown';
      if (onNodeSelect) {
        onNodeSelect(label, type);
      }
    });

    cyRef.current = cy;

    setTimeout(() => {
      if (cyRef.current) {
        cyRef.current.resize();
        cyRef.current.fit();
      }
    }, 150);

    return () => {
      if (cyRef.current) {
        cyRef.current.destroy();
      }
    };
  }, [graphData, onNodeSelect]);

  return (
    <div className="w-full h-full relative bg-[#040817] rounded-2xl overflow-hidden flex-1 border border-cyan-500/20 shadow-[inset_0_0_40px_rgba(0,0,0,0.8)]">
      <div className="absolute top-3 left-3 z-10 bg-[#070f26]/80 backdrop-blur-md px-3 py-1 rounded-full border border-cyan-400/30 text-[10px] font-mono text-cyan-300 shadow-[0_0_15px_rgba(56,189,248,0.2)] flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
        Synaptic Neural Topology Canvas (Interactive)
      </div>
      <div
        ref={containerRef}
        style={{ width: '100%', height: '100%', minHeight: '380px', display: 'block' }}
      />
    </div>
  );
}
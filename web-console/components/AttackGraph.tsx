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
          label: String(e.data.label || 'LINKS_TO'),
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
            'background-color': '#161b22',
            'label': 'data(label)',
            'color': '#c9d1d9',
            'font-size': '10px',
            'font-family': 'JetBrains Mono, monospace',
            'text-valign': 'bottom',
            'text-margin-y': 6,
            'border-width': 1.5,
            'border-color': '#58a6ff',
            'width': 36,
            'height': 36,
            'shape': 'round-rectangle',
          },
        },
        {
          selector: 'node[type = "Attacker"]',
          style: {
            'border-color': '#f85149',
            'background-color': '#21262d',
          },
        },
        {
          selector: 'node[type = "BankAccount"], node[type = "UPIVPA"]',
          style: {
            'border-color': '#d29922',
            'background-color': '#21262d',
          },
        },
        {
          selector: 'node[type = "Device"]',
          style: {
            'border-color': '#3fb950',
            'background-color': '#21262d',
          },
        },
        {
          selector: 'node[type = "TelecomSIM"]',
          style: {
            'border-color': '#bc8cff',
            'background-color': '#21262d',
          },
        },
        {
          selector: 'node:selected',
          style: {
            'border-color': '#ffffff',
            'border-width': 2.5,
            'background-color': '#1f6feb',
          },
        },
        {
          selector: 'edge',
          style: {
            'width': 1.5,
            'line-color': '#30363d',
            'target-arrow-color': '#58a6ff',
            'target-arrow-shape': 'triangle',
            'curve-style': 'bezier',
            'label': 'data(label)',
            'font-size': '9px',
            'font-family': 'JetBrains Mono, monospace',
            'color': '#8b949e',
            'text-rotation': 'autorotate',
            'text-background-opacity': 0.95,
            'text-background-color': '#0d1117',
            'text-background-padding': '2px',
          },
        },
      ],
      layout: {
        name: 'circle',
        padding: 40,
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
    <div className="w-full h-full relative bg-[#090d13] overflow-hidden flex-1">
      <div className="absolute top-2.5 left-2.5 z-10 bg-[#161b22]/90 px-2.5 py-0.5 rounded border border-[#30363d] text-[10px] font-mono text-[#8b949e]">
        CANVAS: CASE/UCO 2.0 GRAPH CALIBRATED
      </div>
      <div
        ref={containerRef}
        style={{ width: '100%', height: '100%', minHeight: '380px', display: 'block' }}
      />
    </div>
  );
}
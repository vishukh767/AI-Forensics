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
    if (!containerRef.current || !graphData) return;
    const nodes = graphData.nodes || [];
    const edges = graphData.edges || [];
    if (!nodes.length) return;

    if (cyRef.current) {
      cyRef.current.destroy();
    }

    const elements = [
      ...nodes.map((n) => ({
        group: 'nodes' as const,
        data: {
          id: String(n.data.id),
          label: String(n.data.label || n.data.id),
          type: n.data.type || 'Entity',
        },
      })),
      ...edges.map((e, idx) => ({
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
            'background-color': '#161c28',
            'label': 'data(label)',
            'color': '#cbd5e1',
            'font-size': '10px',
            'font-family': 'JetBrains Mono, monospace',
            'text-valign': 'bottom',
            'text-margin-y': 6,
            'border-width': 1.5,
            'border-color': '#3b82f6',
            'width': 36,
            'height': 36,
            'shape': 'round-rectangle',
          },
        },
        {
          selector: 'node[type = "Attacker"]',
          style: {
            'border-color': '#f43f5e',
            'background-color': '#1e2637',
          },
        },
        {
          selector: 'node[type = "BankAccount"], node[type = "UPIVPA"]',
          style: {
            'border-color': '#f59e0b',
            'background-color': '#1e2637',
          },
        },
        {
          selector: 'node[type = "Device"]',
          style: {
            'border-color': '#10b981',
            'background-color': '#1e2637',
          },
        },
        {
          selector: 'node[type = "TelecomSIM"]',
          style: {
            'border-color': '#a855f7',
            'background-color': '#1e2637',
          },
        },
        {
          selector: 'node:selected',
          style: {
            'border-color': '#ffffff',
            'border-width': 2.5,
            'background-color': '#2563eb',
          },
        },
        {
          selector: 'edge',
          style: {
            'width': 1.5,
            'line-color': '#2a3449',
            'target-arrow-color': '#3b82f6',
            'target-arrow-shape': 'triangle',
            'curve-style': 'bezier',
            'label': 'data(label)',
            'font-size': '9px',
            'font-family': 'JetBrains Mono, monospace',
            'color': '#94a3b8',
            'text-rotation': 'autorotate',
            'text-background-opacity': 0.95,
            'text-background-color': '#10141d',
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
    <div className="w-full h-full relative bg-[#07090e] overflow-hidden flex-1">
      <div className="absolute top-2.5 left-2.5 z-10 bg-[#161c28]/90 px-2.5 py-0.5 rounded border border-[#232b3d] text-[10px] font-mono text-[#94a3b8]">
        CANVAS: CASE/UCO 2.0 KNOWLEDGE ONTOLOGY
      </div>
      <div
        ref={containerRef}
        style={{ width: '100%', height: '100%', minHeight: '380px', display: 'block' }}
      />
    </div>
  );
}
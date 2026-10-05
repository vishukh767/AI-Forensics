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
          label: String(e.data.label || 'CORRELATES_TO'),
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
            'background-color': '#0284c7',
            'label': 'data(label)',
            'color': '#f8fafc',
            'font-size': '12px',
            'text-valign': 'bottom',
            'text-margin-y': 8,
            'border-width': 2,
            'border-color': '#38bdf8',
            'width': 44,
            'height': 44,
          },
        },
        {
          selector: 'node:selected',
          style: {
            'background-color': '#06b6d4',
            'border-color': '#f8fafc',
            'border-width': 3,
          },
        },
        {
          selector: 'edge',
          style: {
            'width': 2,
            'line-color': '#475569',
            'target-arrow-color': '#38bdf8',
            'target-arrow-shape': 'triangle',
            'curve-style': 'bezier',
            'label': 'data(label)',
            'font-size': '10px',
            'color': '#94a3b8',
            'text-rotation': 'autorotate',
            'text-background-opacity': 0.9,
            'text-background-color': '#0f172a',
            'text-background-padding': '3px',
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
      <div className="w-full h-full relative bg-slate-950 border border-slate-900 rounded-lg overflow-hidden flex-1">
        <div className="absolute top-2 left-2 z-10 bg-slate-900/90 backdrop-blur px-2.5 py-0.5 rounded border border-slate-800 text-[10px] font-mono text-cyan-400">
          Interactive ATT&CK Canvas (Click Node to Query)
        </div>
        <div
          ref={containerRef}
          style={{ width: '100%', height: '100%', minHeight: '380px', display: 'block' }}
        />
      </div>
    );
}
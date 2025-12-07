import React, { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';

interface NeuralGraphProps {
  data: {
    nodes: any[];
    links: any[];
  };
}

export const NeuralGraph: React.FC<NeuralGraphProps> = ({ data }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [selectedNode, setSelectedNode] = useState<any>(null);

  // Re-run simulation when data changes
  useEffect(() => {
    if (!svgRef.current || !wrapperRef.current) return;
    
    const width = wrapperRef.current.clientWidth;
    const height = wrapperRef.current.clientHeight;

    // Clear previous
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    // Create container group for zoom
    const g = svg.append("g");

    // Add Zoom behavior
    const zoom = d3.zoom()
        .scaleExtent([0.1, 4])
        .on("zoom", (event) => {
            g.attr("transform", event.transform);
        });
    // @ts-ignore
    svg.call(zoom);

    // Deep copy data for D3 to mutate
    const nodes = data.nodes.map(d => ({ ...d }));
    const links = data.links.map(d => ({ ...d }));

    // Simulation
    const simulation = d3.forceSimulation(nodes)
        .force("link", d3.forceLink(links).id((d: any) => d.id).distance(100))
        .force("charge", d3.forceManyBody().strength(-300))
        .force("center", d3.forceCenter(width / 2, height / 2))
        .force("collide", d3.forceCollide().radius((d: any) => d.val + 10));

    // Links
    const link = g.append("g")
        .attr("stroke", "#999")
        .attr("stroke-opacity", 0.3)
        .selectAll("line")
        .data(links)
        .join("line")
        .attr("stroke-width", 1.5)
        .attr("class", "hover:stroke-astro-cyan transition-colors cursor-pointer");

    // Nodes
    const node = g.append("g")
        .attr("stroke", "#fff")
        .attr("stroke-width", 1.5)
        .selectAll("g")
        .data(nodes)
        .join("g")
        .call(drag(simulation));

    // Circle (Body)
    node.append("circle")
        .attr("r", (d: any) => d.val)
        .attr("fill", (d: any) => {
           if (d.group === 'core') return '#00E0FF'; // Cyan
           if (d.group === 'risk') return '#FF2E2E'; // Red
           if (d.group === 'benefit') return '#00FF94'; // Green
           return '#FACC15'; // Yellow
        })
        .attr("class", "cursor-pointer hover:filter hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all")
        .on("click", (e, d) => {
            e.stopPropagation();
            setSelectedNode(d);
        });

    // Labels
    node.append("text")
        .text((d: any) => d.id)
        .attr("x", (d: any) => d.val + 5)
        .attr("y", 4)
        .attr("fill", "white")
        .attr("font-size", "10px")
        .attr("font-family", "JetBrains Mono")
        .attr("opacity", 0.8)
        .attr("stroke", "none");

    // Simulation Tick
    simulation.on("tick", () => {
        link
            .attr("x1", (d: any) => d.source.x)
            .attr("y1", (d: any) => d.source.y)
            .attr("x2", (d: any) => d.target.x)
            .attr("y2", (d: any) => d.target.y);

        node
            .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
    });

    return () => {
      simulation.stop();
    };
  }, [data]); // Rerun when data changes

  // Drag utility
  const drag = (simulation: any) => {
    function dragstarted(event: any) {
      if (!event.active) simulation.alphaTarget(0.3).restart();
      event.subject.fx = event.subject.x;
      event.subject.fy = event.subject.y;
    }
    
    function dragged(event: any) {
      event.subject.fx = event.x;
      event.subject.fy = event.y;
    }
    
    function dragended(event: any) {
      if (!event.active) simulation.alphaTarget(0);
      event.subject.fx = null;
      event.subject.fy = null;
    }
    
    return d3.drag()
        .on("start", dragstarted)
        .on("drag", dragged)
        .on("end", dragended);
  };

  return (
    <div ref={wrapperRef} className="w-full h-full relative" onClick={() => setSelectedNode(null)}>
      <svg ref={svgRef} className="w-full h-full block" />
      
      {/* Node Info Popover */}
      {selectedNode && (
        <div className="absolute top-8 left-8 bg-black/90 border border-astro-cyan/50 p-4 rounded-lg backdrop-blur-md shadow-[0_0_20px_rgba(0,224,255,0.1)] w-64 animate-[scan_0.2s_ease-out]">
           <div className="flex justify-between items-start mb-2">
              <h3 className="font-bold text-white text-lg">{selectedNode.id}</h3>
              <span className="text-[10px] font-mono text-astro-cyan border border-astro-cyan px-1 rounded uppercase">{selectedNode.group}</span>
           </div>
           <p className="text-gray-400 text-xs mb-3">
              Concept extracted from <span className="text-white underline decoration-dashed">Sales_Playbook_v3.pdf</span>.
           </p>
           <div className="bg-white/5 p-2 rounded text-xs italic text-gray-300 font-serif border-l-2 border-gray-500">
             "Pricing tiers are subject to change based on enterprise volume licensing agreements..." (Page 12)
           </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex gap-4 pointer-events-none">
         <LegendItem color="bg-astro-cyan" label="Core" />
         <LegendItem color="bg-astro-green" label="Benefit" />
         <LegendItem color="bg-astro-red" label="Objection" />
      </div>
    </div>
  );
};

const LegendItem = ({ color, label }: any) => (
  <div className="flex items-center gap-2 bg-black/40 px-2 py-1 rounded backdrop-blur-sm">
    <div className={`w-2 h-2 rounded-full ${color}`} />
    <span className="text-[10px] text-gray-300 uppercase font-mono">{label}</span>
  </div>
);
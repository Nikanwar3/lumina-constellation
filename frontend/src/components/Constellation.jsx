import React, { useRef, useState, useEffect } from "react";
import ForceGraph2D from "react-force-graph-2d";
import { X } from "lucide-react";

export default function Constellation({ data }) {
    const fgRef = useRef();
    const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
    const [selectedNode, setSelectedNode] = useState(null);

    // Handle Resize Events dynamically
    useEffect(() => {
        const handleResize = () => setDimensions({ width: window.innerWidth, height: window.innerHeight });
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div className="absolute inset-0">

            {/* Network Graph Rendering */}
            <ForceGraph2D
                ref={fgRef}
                graphData={data}
                nodeLabel="name"
                width={dimensions.width}
                height={dimensions.height}
                backgroundColor="#0A0A1A"

                // Interaction Logic
                onNodeClick={(node) => {
                    setSelectedNode(node);

                    // Slight automatic zoom animation to the star
                    fgRef.current.centerAt(node.x, node.y, 1000);
                    fgRef.current.zoom(2.5, 1000);
                }}

                // Style the Lines connecting the stars
                linkColor={() => "rgba(99, 102, 241, 0.4)"} // Indigo-500
                linkWidth={1.5}
                linkDirectionalParticles={2} // Glowing dots moving down the line
                linkDirectionalParticleSpeed={0.005}

                // Custom Visual Rendering for Nodes
                nodeCanvasObject={(node, ctx, globalScale) => {
                    const label = node.name;
                    const fontSize = 12 / globalScale;

                    ctx.font = `${fontSize}px Sans-Serif`;
                    const textWidth = ctx.measureText(label).width;
                    const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.2);

                    // Draw the Star (Node)
                    ctx.beginPath();
                    // Selected node is larger
                    const radius = node === selectedNode ? Math.max(8, node.val) : 5;
                    ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI, false);

                    // Color Logic
                    ctx.fillStyle = node === selectedNode ? "#fbbf24" : "#e0e7ff"; // Amber / Light Indigo
                    ctx.fill();

                    // Add a glow effect
                    ctx.shadowColor = ctx.fillStyle;
                    ctx.shadowBlur = 15;

                    // Draw Name Label Below Node
                    if (globalScale > 1.5) {
                        ctx.textAlign = "center";
                        ctx.textBaseline = "middle";
                        ctx.fillStyle = node === selectedNode ? "#fbbf24" : "rgba(255, 255, 255, 0.8)";
                        ctx.fillText(label, node.x, node.y + radius + 8);
                    }
                }}
            />

            {/* Floating Info Panel - Opened when a node is clicked */}
            {selectedNode && (
                <div className="absolute right-0 top-0 h-full w-96 p-6 z-20 transition-all duration-300 transform translate-x-0">
                    <div className="frosted-glass h-full rounded-2xl p-6 relative flex flex-col items-center">

                        <button
                            onClick={() => setSelectedNode(null)}
                            className="absolute top-4 right-4 text-white/50 hover:text-white"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <div className="mt-8 mb-4 w-32 h-32 rounded-full border-4 border-indigo-400 overflow-hidden shadow-[0_0_30px_rgba(79,70,229,0.5)]">
                            <img
                                src={selectedNode.photoUrl || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                                alt={selectedNode.name}
                                className="w-full h-full object-cover"
                                onError={(e) => e.target.src = "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                            />
                        </div>

                        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-purple-300 text-center">
                            {selectedNode.name}
                        </h2>

                        <div className="flex-1 mt-6 w-full text-indigo-50/80 leading-relaxed overflow-y-auto pr-2 custom-scrollbar text-sm">
                            <p className="bg-white/5 p-4 rounded-xl border border-white/10 italic">
                                {selectedNode.story}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

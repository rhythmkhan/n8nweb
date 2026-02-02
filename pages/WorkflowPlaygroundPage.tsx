import React, { useState } from 'react';
import { Play, Save, Share2, Download, Plus, Trash2, Settings } from 'lucide-react';
import { motion } from 'framer-motion';

interface Node {
    id: string;
    type: 'trigger' | 'action' | 'logic';
    name: string;
    x: number;
    y: number;
    config: any;
}

const WorkflowPlaygroundPage: React.FC = () => {
    const [nodes, setNodes] = useState<Node[]>([
        { id: '1', type: 'trigger', name: 'Webhook', x: 100, y: 200, config: {} }
    ]);
    const [selectedNode, setSelectedNode] = useState<string | null>(null);

    const nodeTypes = [
        { type: 'trigger', name: 'Webhook', icon: '🎯', color: 'bg-blue-500' },
        { type: 'trigger', name: 'Schedule', icon: '⏰', color: 'bg-green-500' },
        { type: 'action', name: 'HTTP Request', icon: '🌐', color: 'bg-purple-500' },
        { type: 'action', name: 'Email', icon: '📧', color: 'bg-pink-500' },
        { type: 'logic', name: 'IF', icon: '🔀', color: 'bg-orange-500' },
        { type: 'logic', name: 'Function', icon: '⚡', color: 'bg-yellow-500' }
    ];

    const addNode = (type: string) => {
        const newNode: Node = {
            id: Date.now().toString(),
            type: type as any,
            name: nodeTypes.find(n => n.type === type)?.name || 'Node',
            x: 300,
            y: 200 + (nodes.length * 100),
            config: {}
        };
        setNodes([...nodes, newNode]);
    };

    const runWorkflow = () => {
        alert('🚀 Workflow executed! (In production, this would run your n8n workflow)');
    };

    return (
        <div className="h-screen flex flex-col bg-gray-900">
            {/* Header */}
            <div className="bg-gray-800 text-white p-4 flex items-center justify-between border-b border-gray-700">
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-bold">n8n Playground</h1>
                    <span className="px-3 py-1 bg-green-600 rounded-full text-xs font-bold">LIVE EDITOR</span>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={runWorkflow}
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2"
                    >
                        <Play size={16} />
                        Run
                    </button>
                    <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2">
                        <Save size={16} />
                        Save
                    </button>
                    <button className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition flex items-center gap-2">
                        <Share2 size={16} />
                        Share
                    </button>
                    <button className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition">
                        <Download size={16} />
                    </button>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Node Palette */}
                <div className="w-64 bg-gray-800 border-r border-gray-700 overflow-y-auto">
                    <div className="p-4">
                        <h2 className="text-white font-semibold mb-4">Node Library</h2>
                        <div className="space-y-2">
                            {nodeTypes.map((node, i) => (
                                <motion.button
                                    key={i}
                                    onClick={() => addNode(node.type)}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className={`w-full p-3 ${node.color} text-white rounded-lg hover:opacity-90 transition flex items-center gap-3`}
                                >
                                    <span className="text-2xl">{node.icon}</span>
                                    <div className="text-left">
                                        <p className="font-medium text-sm">{node.name}</p>
                                        <p className="text-xs opacity-80">{node.type}</p>
                                    </div>
                                    <Plus size={16} className="ml-auto" />
                                </motion.button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Canvas */}
                <div className="flex-1 bg-gray-900 relative overflow-auto" style={{ backgroundImage: 'radial-gradient(circle, #374151 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
                    {nodes.map((node) => (
                        <motion.div
                            key={node.id}
                            drag
                            dragMomentum={false}
                            initial={{ x: node.x, y: node.y }}
                            onClick={() => setSelectedNode(node.id)}
                            className={`absolute w-48 bg-gray-800 border-2 ${selectedNode === node.id ? 'border-accent-violet' : 'border-gray-600'
                                } rounded-xl p-4 cursor-move hover:shadow-lg transition`}
                            style={{ left: node.x, top: node.y }}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-2xl">
                                    {nodeTypes.find(n => n.name === node.name)?.icon || '📦'}
                                </span>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setNodes(nodes.filter(n => n.id !== node.id));
                                    }}
                                    className="text-gray-400 hover:text-red-500 transition"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                            <h3 className="text-white font-medium text-sm mb-1">{node.name}</h3>
                            <p className="text-gray-400 text-xs">{node.type}</p>

                            {/* Connection Points */}
                            <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-accent-violet rounded-full border-2 border-gray-900"></div>
                            {node.id !== '1' && (
                                <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-accent-cyan rounded-full border-2 border-gray-900"></div>
                            )}
                        </motion.div>
                    ))}

                    {/* Instructions */}
                    {nodes.length === 1 && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="bg-gray-800/90 backdrop-blur text-white p-8 rounded-2xl max-w-md text-center">
                                <h3 className="text-2xl font-bold mb-4">Welcome to n8n Playground! 🎮</h3>
                                <p className="text-gray-300 mb-4">
                                    Click nodes from the left panel to add them to your workflow.
                                    Drag nodes to position them, then configure and connect them!
                                </p>
                                <p className="text-sm text-accent-violet">
                                    Try adding an HTTP Request node to get started →
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Properties Panel */}
                {selectedNode && (
                    <motion.div
                        initial={{ x: 300 }}
                        animate={{ x: 0 }}
                        className="w-80 bg-gray-800 border-l border-gray-700 p-4 overflow-y-auto"
                    >
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-white font-semibold flex items-center gap-2">
                                <Settings size={16} />
                                Node Settings
                            </h2>
                            <button
                                onClick={() => setSelectedNode(null)}
                                className="text-gray-400 hover:text-white transition text-sm"
                            >
                                Close
                            </button>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-gray-400 text-sm mb-2">Node Name</label>
                                <input
                                    type="text"
                                    defaultValue={nodes.find(n => n.id === selectedNode)?.name}
                                    className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                />
                            </div>
                            <div>
                                <label className="block text-gray-400 text-sm mb-2">Configuration</label>
                                <textarea
                                    rows={6}
                                    placeholder="Add your node configuration here..."
                                    className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                />
                            </div>
                            <button className="w-full py-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition">
                                Save Settings
                            </button>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default WorkflowPlaygroundPage;

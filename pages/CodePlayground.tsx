import React, { useState } from 'react';
import { Play, RotateCcw, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const CodePlayground: React.FC = () => {
    const [code, setCode] = useState(`// Try some JavaScript!\nconst greet = (name) => {\n  return \`Hello, \${name}! Welcome to n8n BD!\`;\n};\n\n console.log(greet("Student"));`);
    const [output, setOutput] = useState('');
    const [language, setLanguage] = useState('javascript');

    const runCode = () => {
        try {
            // Clear previous output
            setOutput('');

            // Capture console.log
            const logs: string[] = [];
            const originalLog = console.log;
            console.log = (...args) => {
                logs.push(args.map(arg =>
                    typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
                ).join(' '));
            };

            // Execute code
            eval(code);

            // Restore console.log
            console.log = originalLog;

            // Set output
            setOutput(logs.join('\n') || 'Code executed successfully (no output)');
        } catch (error: any) {
            setOutput(`Error: ${error.message}`);
        }
    };

    const resetCode = () => {
        setCode(`// Try some JavaScript!\nconst greet = (name) => {\n  return \`Hello, \${name}!\`;\n};\n\nconsole.log(greet("Student"));`);
        setOutput('');
    };

    const examples = [
        {
            name: 'Array Methods',
            code: `const numbers = [1, 2, 3, 4, 5];\n\nconst doubled = numbers.map(n => n * 2);\nconst sum = numbers.reduce((a, b) => a + b, 0);\n\nconsole.log('Doubled:', doubled);\nconsole.log('Sum:', sum);`
        },
        {
            name: 'n8n Function Node',
            code: `// Simulate n8n function node\nconst items = [\n  { json: { name: 'John', age: 30 } },\n  { json: { name: 'Jane', age: 25 } }\n];\n\nconst processed = items.map(item => ({\n  json: {\n    ...item.json,\n    ageInMonths: item.json.age * 12\n  }\n}));\n\nconsole.log(JSON.stringify(processed, null, 2));`
        },
        {
            name: 'API Data Transform',
            code: `// Transform API response\nconst apiResponse = {\n  data: [\n    { id: 1, first_name: 'Karim', last_name: 'Ahmed' },\n    { id: 2, first_name: 'Nadia', last_name: 'Islam' }\n  ]\n};\n\nconst transformed = apiResponse.data.map(user => ({\n  id: user.id,\n  fullName: \`\${user.first_name} \${user.last_name}\`\n}));\n\nconsole.log(transformed);`
        }
    ];

    return (
        <div className="h-screen bg-gray-900 flex flex-col">
            {/* Header */}
            <div className="bg-gray-800 border-b border-gray-700 p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <h1 className="text-xl font-bold text-white">Code Playground</h1>
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="bg-gray-700 text-white rounded-lg px-3 py-1.5 text-sm border border-gray-600"
                    >
                        <option value="javascript">JavaScript</option>
                        <option value="python">Python (Coming Soon)</option>
                    </select>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={runCode}
                        className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition flex items-center gap-2"
                    >
                        <Play size={16} />
                        Run
                    </button>
                    <button
                        onClick={resetCode}
                        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition flex items-center gap-2"
                    >
                        <RotateCcw size={16} />
                        Reset
                    </button>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Examples Sidebar */}
                <div className="w-64 bg-gray-800 border-r border-gray-700 overflow-y-auto">
                    <div className="p-4">
                        <h3 className="text-white font-semibold mb-3">Examples</h3>
                        <div className="space-y-2">
                            {examples.map((example, i) => (
                                <button
                                    key={i}
                                    onClick={() => {
                                        setCode(example.code);
                                        setOutput('');
                                    }}
                                    className="w-full p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition text-left"
                                >
                                    <p className="text-sm font-medium text-white">{example.name}</p>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Editor & Output */}
                <div className="flex-1 flex flex-col">
                    {/* Code Editor */}
                    <div className="flex-1 p-4">
                        <textarea
                            value={code}
                            onChange={(e) => setCode(e.target.value)}
                            className="w-full h-full bg-gray-800 text-white font-mono text-sm p-4 rounded-lg border border-gray-700 focus:outline-none focus:ring-2 focus:ring-accent-violet resize-none"
                            spellCheck={false}
                        />
                    </div>

                    {/* Output */}
                    <div className="h-48 border-t border-gray-700 bg-black p-4 overflow-y-auto">
                        <div className="flex items-center justify-between mb-2">
                            <h3 className="text-white font-semibold text-sm">Output</h3>
                            {output && (
                                <button
                                    onClick={() => navigator.clipboard.writeText(output)}
                                    className="text-gray-400 hover:text-white transition text-sm flex items-center gap-1"
                                >
                                    <Download size={14} />
                                    Copy
                                </button>
                            )}
                        </div>
                        <pre className="text-green-400 font-mono text-sm whitespace-pre-wrap">
                            {output || '// Run your code to see output here'}
                        </pre>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CodePlayground;

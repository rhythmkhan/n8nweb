import React, { useState } from 'react';
import { Play, Code, Zap, Copy } from 'lucide-react';
import { motion } from 'framer-motion';

const APITestingPlayground: React.FC = () => {
    const [method, setMethod] = useState('GET');
    const [url, setUrl] = useState('https://jsonplaceholder.typicode.com/users');
    const [headers, setHeaders] = useState('{\n  "Content-Type": "application/json"\n}');
    const [body, setBody] = useState('');
    const [response, setResponse] = useState('');
    const [loading, setLoading] = useState(false);

    const methods = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'];

    const testAPI = async () => {
        setLoading(true);
        setResponse('');

        try {
            const parsedHeaders = JSON.parse(headers || '{}');
            const options: RequestInit = {
                method,
                headers: parsedHeaders
            };

            if (body && method !== 'GET') {
                options.body = body;
            }

            const res = await fetch(url, options);
            const data = await res.json();

            const responseData = {
                status: res.status,
                statusText: res.statusText,
                headers: Object.fromEntries(res.headers.entries()),
                data
            };

            setResponse(JSON.stringify(responseData, null, 2));
        } catch (error: any) {
            setResponse(`Error: ${error.message}`);
        } finally {
            setLoading(false);
        }
    };

    const examples = [
        {
            name: 'Get Users',
            method: 'GET',
            url: 'https://jsonplaceholder.typicode.com/users'
        },
        {
            name: 'Create Post',
            method: 'POST',
            url: 'https://jsonplaceholder.typicode.com/posts',
            body: '{\n  "title": "Test Post",\n  "body": "This is a test",\n  "userId": 1\n}'
        }
    ];

    return (
        <div className="min-h-screen bg-gray-900 text-white">
            {/* Header */}
            <div className="bg-gray-800 border-b border-gray-700 py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-3xl font-bold mb-2">API Testing Playground</h1>
                    <p className="text-gray-400">Test APIs before building your n8n workflows</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Examples Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-gray-800 rounded-xl p-4">
                            <h3 className="font-semibold mb-4 flex items-center gap-2">
                                <Zap size={16} />
                                Quick Examples
                            </h3>
                            <div className="space-y-2">
                                {examples.map((example, i) => (
                                    <button
                                        key={i}
                                        onClick={() => {
                                            setMethod(example.method);
                                            setUrl(example.url);
                                            setBody(example.body || '');
                                        }}
                                        className="w-full p-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition text-left"
                                    >
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs font-mono bg-blue-600 px-2 py-0.5 rounded">
                                                {example.method}
                                            </span>
                                            <span className="text-sm font-medium">{example.name}</span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Main Area */}
                    <div className="lg:col-span-3 space-y-6">
                        {/* Request Builder */}
                        <div className="bg-gray-800 rounded-xl p-6">
                            <h2 className="text-xl font-bold mb-4">Request</h2>

                            {/* Method  URL */}
                            <div className="flex gap-3 mb-4">
                                <select
                                    value={method}
                                    onChange={(e) => setMethod(e.target.value)}
                                    className="bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 font-mono"
                                >
                                    {methods.map(m => (
                                        <option key={m} value={m}>{m}</option>
                                    ))}
                                </select>
                                <input
                                    type="text"
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    placeholder="https://api.example.com/endpoint"
                                    className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 font-mono focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                />
                                <button
                                    onClick={testAPI}
                                    disabled={loading}
                                    className="px-6 py-2 bg-green-600 hover:bg-green-700 rounded-lg transition flex items-center gap-2 font-medium disabled:opacity-50"
                                >
                                    <Play size={16} />
                                    {loading ? 'Sending...' : 'Send'}
                                </button>
                            </div>

                            {/* Headers */}
                            <div className="mb-4">
                                <label className="block text-sm font-medium mb-2">Headers</label>
                                <textarea
                                    value={headers}
                                    onChange={(e) => setHeaders(e.target.value)}
                                    rows={4}
                                    className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                />
                            </div>

                            {/* Body */}
                            {method !== 'GET' && (
                                <div>
                                    <label className="block text-sm font-medium mb-2">Body</label>
                                    <textarea
                                        value={body}
                                        onChange={(e) => setBody(e.target.value)}
                                        rows={6}
                                        placeholder='{\n  "key": "value"\n}'
                                        className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-accent-violet"
                                    />
                                </div>
                            )}
                        </div>

                        {/* Response */}
                        {response && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-gray-800 rounded-xl p-6"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-xl font-bold">Response</h2>
                                    <button
                                        onClick={() => navigator.clipboard.writeText(response)}
                                        className="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-lg transition flex items-center gap-2 text-sm"
                                    >
                                        <Copy size={14} />
                                        Copy
                                    </button>
                                </div>
                                <pre className="bg-gray-900 border border-gray-700 rounded-lg p-4 overflow-x-auto text-sm font-mono">
                                    {response}
                                </pre>
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default APITestingPlayground;

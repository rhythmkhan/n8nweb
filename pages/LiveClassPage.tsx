import React, { useState } from 'react';
import { Video, Mic, MicOff, VideoOff, Users, MessageCircle, Send } from 'lucide-react';
import { motion } from 'framer-motion';

interface LiveClassProps {
    classTitle: string;
    instructor: string;
}

const LiveClassPage: React.FC<LiveClassProps> = ({ classTitle, instructor }) => {
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoOff, setIsVideoOff] = useState(false);
    const [chatMessage, setChatMessage] = useState('');
    const [messages, setMessages] = useState([
        { id: '1', user: 'Karim', text: 'Hello everyone!' },
        { id: '2', user: 'Nadia', text: 'Excited for this class!' }
    ]);

    const sendMessage = () => {
        if (!chatMessage.trim()) return;
        setMessages([...messages, { id: Date.now().toString(), user: 'You', text: chatMessage }]);
        setChatMessage('');
    };

    return (
        <div className="min-h-screen bg-gray-900 flex flex-col">
            {/* Header */}
            <div className="bg-gray-800 text-white py-4 px-6 flex items-center justify-between">
                <div>
                    <h1 className="text-xl font-bold">{classTitle}</h1>
                    <p className="text-sm text-gray-400">with {instructor}</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Users size={20} className="text-gray-400" />
                        <span className="text-sm">45 participants</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        <span className="text-sm text-red-500">LIVE</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex">
                {/* Video Area */}
                <div className="flex-1 bg-black relative">
                    {/* Main Video */}
                    <div className="w-full h-full flex items-center justify-center">
                        <div className="bg-gradient-to-br from-accent-violet to-accent-cyan w-full h-full flex items-center justify-center">
                            <div className="text-center text-white">
                                <Video size={64} className="mx-auto mb-4" />
                                <p className="text-xl font-semibold">Live Stream</p>
                                <p className="text-sm opacity-80">Video feed would appear here</p>
                            </div>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                        <div className="flex items-center justify-center gap-4">
                            <button
                                onClick={() => setIsMuted(!isMuted)}
                                className={`p-4 rounded-full transition ${isMuted ? 'bg-red-500' : 'bg-gray-700 hover:bg-gray-600'
                                    }`}
                            >
                                {isMuted ? <MicOff className="text-white" size={24} /> : <Mic className="text-white" size={24} />}
                            </button>
                            <button
                                onClick={() => setIsVideoOff(!isVideoOff)}
                                className={`p-4 rounded-full transition ${isVideoOff ? 'bg-red-500' : 'bg-gray-700 hover:bg-gray-600'
                                    }`}
                            >
                                {isVideoOff ? <VideoOff className="text-white" size={24} /> : <Video className="text-white" size={24} />}
                            </button>
                            <button className="px-6 py-3 bg-red-600 text-white rounded-full hover:bg-red-700 transition font-medium">
                                Leave Class
                            </button>
                        </div>
                    </div>
                </div>

                {/* Chat Sidebar */}
                <div className="w-80 bg-white flex flex-col">
                    <div className="p-4 border-b border-gray-200">
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                            <MessageCircle size={20} />
                            Live Chat
                        </h3>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {messages.map((msg) => (
                            <div key={msg.id} className="bg-gray-50 rounded-lg p-3">
                                <p className="font-semibold text-sm text-accent-violet">{msg.user}</p>
                                <p className="text-sm text-gray-700">{msg.text}</p>
                            </div>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-gray-200">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={chatMessage}
                                onChange={(e) => setChatMessage(e.target.value)}
                                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                                placeholder="Type a message..."
                                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-violet"
                            />
                            <button
                                onClick={sendMessage}
                                className="p-2 bg-accent-violet text-white rounded-lg hover:bg-opacity-90 transition"
                            >
                                <Send size={18} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LiveClassPage;

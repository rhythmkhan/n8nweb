import React, { useState, useEffect } from 'react';
import { Mic, MicOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const VoiceCommands: React.FC = () => {
    const navigate = useNavigate();
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [recognition, setRecognition] = useState<any>(null);

    useEffect(() => {
        // Check if browser supports speech recognition
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

        if (SpeechRecognition) {
            const recog = new SpeechRecognition();
            recog.continuous = false;
            recog.interimResults = true;
            recog.lang = 'en-US';

            recog.onresult = (event: any) => {
                const current = event.resultIndex;
                const transcript = event.results[current][0].transcript.toLowerCase();
                setTranscript(transcript);

                if (event.results[current].isFinal) {
                    processCommand(transcript);
                }
            };

            recog.onend = () => {
                setIsListening(false);
            };

            setRecognition(recog);
        }
    }, []);

    const toggleListening = () => {
        if (!recognition) {
            alert('Voice commands not supported in your browser. Try Chrome or Edge.');
            return;
        }

        if (isListening) {
            recognition.stop();
            setIsListening(false);
        } else {
            recognition.start();
            setIsListening(true);
            setTranscript('');
        }
    };

    const processCommand = (command: string) => {
        // Navigation commands
        if (command.includes('go to') || command.includes('open')) {
            if (command.includes('dashboard')) {
                navigate('/student-dashboard');
            } else if (command.includes('course') || command.includes('courses')) {
                navigate('/courses');
            } else if (command.includes('workflow') || command.includes('workflows')) {
                navigate('/workflows');
            } else if (command.includes('playground')) {
                navigate('/playground');
            } else if (command.includes('blog')) {
                navigate('/blog');
            } else if (command.includes('community')) {
                navigate('/community');
            } else if (command.includes('home')) {
                navigate('/');
            }
        }

        // Action commands
        if (command.includes('search for')) {
            const query = command.replace('search for', '').trim();
            navigate(`/courses?search=${query}`);
        }

        if (command.includes('play') && command.includes('next')) {
            // Would trigger next lesson
            alert('Playing next lesson...');
        }

        if (command.includes('help')) {
            showHelp();
        }

        setTranscript('');
    };

    const showHelp = () => {
        alert(`Voice Commands Available:
    
Navigation:
- "Go to dashboard"
- "Open courses"
- "Go to workflows"
- "Open playground"
- "Go to blog"
- "Go to community"

Actions:
- "Search for [topic]"
- "Play next lesson"
- "Help"
    `);
    };

    return (
        <>
            {/* Voice Button */}
            <button
                onClick={toggleListening}
                className={`fixed bottom-24 right-6 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all z-50 ${isListening
                        ? 'bg-red-500 animate-pulse'
                        : 'bg-gradient-to-r from-accent-violet to-accent-cyan hover:scale-110'
                    }`}
            >
                {isListening ? (
                    <MicOff className="text-white" size={24} />
                ) : (
                    <Mic className="text-white" size={24} />
                )}
            </button>

            {/* Listening Indicator */}
            <AnimatePresence>
                {isListening && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="fixed bottom-40 right-6 bg-white rounded-xl shadow-2xl p-4 z-50 border-2 border-red-500"
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                            <span className="font-semibold text-gray-900">Listening...</span>
                        </div>
                        {transcript && (
                            <p className="text-sm text-gray-600 italic">"{transcript}"</p>
                        )}
                        <p className="text-xs text-gray-400 mt-2">Say "help" for commands</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default VoiceCommands;

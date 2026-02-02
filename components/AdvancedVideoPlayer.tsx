import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX, Settings, Maximize, MessageCircle, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AdvancedVideoPlayerProps {
    videoUrl: string;
    title: string;
    subtitles?: string;
}

const AdvancedVideoPlayer: React.FC<AdvancedVideoPlayerProps> = ({ videoUrl, title, subtitles }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [volume, setVolume] = useState(1);
    const [muted, setMuted] = useState(false);
    const [playbackRate, setPlaybackRate] = useState(1);
    const [showControls, setShowControls] = useState(true);
    const [bookmarks, setBookmarks] = useState<number[]>([]);
    const [showNotes, setShowNotes] = useState(false);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const updateTime = () => setCurrentTime(video.currentTime);
        const updateDuration = () => setDuration(video.duration);

        video.addEventListener('timeupdate', updateTime);
        video.addEventListener('loadedmetadata', updateDuration);

        return () => {
            video.removeEventListener('timeupdate', updateTime);
            video.removeEventListener('loadedmetadata', updateDuration);
        };
    }, []);

    const togglePlay = () => {
        if (videoRef.current) {
            if (playing) {
                videoRef.current.pause();
            } else {
                videoRef.current.play();
            }
            setPlaying(!playing);
        }
    };

    const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
        const time = parseFloat(e.target.value);
        if (videoRef.current) {
            videoRef.current.currentTime = time;
            setCurrentTime(time);
        }
    };

    const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const vol = parseFloat(e.target.value);
        setVolume(vol);
        if (videoRef.current) {
            videoRef.current.volume = vol;
        }
        setMuted(vol === 0);
    };

    const toggleMute = () => {
        setMuted(!muted);
        if (videoRef.current) {
            videoRef.current.muted = !muted;
        }
    };

    const changePlaybackRate = (rate: number) => {
        setPlaybackRate(rate);
        if (videoRef.current) {
            videoRef.current.playbackRate = rate;
        }
    };

    const addBookmark = () => {
        setBookmarks([...bookmarks, currentTime]);
    };

    const jumpToBookmark = (time: number) => {
        if (videoRef.current) {
            videoRef.current.currentTime = time;
            setCurrentTime(time);
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="bg-black rounded-xl overflow-hidden relative group">
            {/* Video */}
            <video
                ref={videoRef}
                className="w-full aspect-video"
                onMouseEnter={() => setShowControls(true)}
                onMouseLeave={() => setShowControls(playing)}
            >
                <source src={videoUrl} type="video/mp4" />
                {subtitles && <track kind="subtitles" src={subtitles} srcLang="en" label="English" />}
            </video>

            {/* Controls Overlay */}
            <AnimatePresence>
                {showControls && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6"
                    >
                        {/* Progress Bar */}
                        <div className="mb-4">
                            <input
                                type="range"
                                min="0"
                                max={duration || 0}
                                value={currentTime}
                                onChange={handleSeek}
                                className="w-full h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:bg-accent-violet [&::-webkit-slider-thumb]:rounded-full"
                            />
                            {/* Bookmarks */}
                            <div className="relative h-2">
                                {bookmarks.map((bookmark, i) => (
                                    <button
                                        key={i}
                                        onClick={() => jumpToBookmark(bookmark)}
                                        className="absolute w-3 h-3 bg-yellow-500 rounded-full -translate-y-1"
                                        style={{ left: `${(bookmark / duration) * 100}%` }}
                                        title={`Bookmark at ${formatTime(bookmark)}`}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                {/* Play/Pause */}
                                <button
                                    onClick={togglePlay}
                                    className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition"
                                >
                                    {playing ? <Pause className="text-white" size={20} /> : <Play className="text-white" size={20} />}
                                </button>

                                {/* Time */}
                                <span className="text-white text-sm font-medium">
                                    {formatTime(currentTime)} / {formatTime(duration)}
                                </span>

                                {/* Volume */}
                                <div className="flex items-center gap-2">
                                    <button onClick={toggleMute} className="text-white hover:text-accent-violet transition">
                                        {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                                    </button>
                                    <input
                                        type="range"
                                        min="0"
                                        max="1"
                                        step="0.1"
                                        value={volume}
                                        onChange={handleVolumeChange}
                                        className="w-20 h-1 bg-gray-600 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                {/* Playback Speed */}
                                <select
                                    value={playbackRate}
                                    onChange={(e) => changePlaybackRate(parseFloat(e.target.value))}
                                    className="bg-white/20 text-white rounded px-2 py-1 text-sm"
                                >
                                    {[0.5, 0.75, 1, 1.25, 1.5, 2].map(rate => (
                                        <option key={rate} value={rate}>{rate}x</option>
                                    ))}
                                </select>

                                {/* Bookmark */}
                                <button
                                    onClick={addBookmark}
                                    className="text-white hover:text-yellow-500 transition"
                                    title="Add bookmark"
                                >
                                    <Bookmark size={20} />
                                </button>

                                {/* Notes */}
                                <button
                                    onClick={() => setShowNotes(!showNotes)}
                                    className="text-white hover:text-accent-violet transition"
                                    title="Toggle notes"
                                >
                                    <MessageCircle size={20} />
                                </button>

                                {/* Fullscreen */}
                                <button className="text-white hover:text-accent-violet transition">
                                    <Maximize size={20} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Notes Panel */}
            <AnimatePresence>
                {showNotes && (
                    <motion.div
                        initial={{ x: 400 }}
                        animate={{ x: 0 }}
                        exit={{ x: 400 }}
                        className="absolute top-0 right-0 w-80 h-full bg-gray-900 p-4 overflow-y-auto"
                    >
                        <h3 className="text-white font-bold mb-3">Video Notes</h3>
                        <textarea
                            placeholder="Take notes while watching..."
                            className="w-full h-full bg-gray-800 text-white border border-gray-700 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-accent-violet"
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default AdvancedVideoPlayer;

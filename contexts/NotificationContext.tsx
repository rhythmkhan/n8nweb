import React, { createContext, useContext, useState, useEffect } from 'react';
import { Bell, X, Check, Info, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Notification {
    id: string;
    type: 'success' | 'info' | 'warning' | 'error';
    title: string;
    message: string;
    timestamp: Date;
    read: boolean;
    action?: {
        label: string;
        url: string;
    };
}

interface NotificationContextType {
    notifications: Notification[];
    addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
    markAsRead: (id: string) => void;
    clearAll: () => void;
    unreadCount: number;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [showPanel, setShowPanel] = useState(false);

    const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
        const newNotification: Notification = {
            ...notification,
            id: Date.now().toString(),
            timestamp: new Date(),
            read: false
        };
        setNotifications(prev => [newNotification, ...prev]);

        // Show browser notification if permitted
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(notification.title, {
                body: notification.message,
                icon: '/icon-192.png'
            });
        }
    };

    const markAsRead = (id: string) => {
        setNotifications(prev =>
            prev.map(notif => notif.id === id ? { ...notif, read: true } : notif)
        );
    };

    const clearAll = () => {
        setNotifications([]);
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    // Request notification permission
    useEffect(() => {
        if ('Notification' in window && Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }, []);

    const getIcon = (type: string) => {
        switch (type) {
            case 'success': return <Check className="text-green-600" size={20} />;
            case 'error': return <X className="text-red-600" size={20} />;
            case 'warning': return <AlertCircle className="text-orange-600" size={20} />;
            default: return <Info className="text-blue-600" size={20} />;
        }
    };

    return (
        <NotificationContext.Provider value={{ notifications, addNotification, markAsRead, clearAll, unreadCount }}>
            {children}

            {/* Notification Bell */}
            <button
                onClick={() => setShowPanel(!showPanel)}
                className="fixed top-20 right-6 p-3 bg-white border border-gray-200 rounded-full shadow-lg hover:shadow-xl transition z-40"
            >
                <Bell size={20} className="text-gray-700" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {unreadCount}
                    </span>
                )}
            </button>

            {/* Notification Panel */}
            <AnimatePresence>
                {showPanel && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowPanel(false)}
                            className="fixed inset-0 bg-black/20 z-40"
                        />

                        {/* Panel */}
                        <motion.div
                            initial={{ opacity: 0, x: 400 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 400 }}
                            className="fixed top-0 right-0 h-full w-96 bg-white shadow-2xl z-50 flex flex-col"
                        >
                            {/* Header */}
                            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
                                    <p className="text-sm text-gray-500">{unreadCount} unread</p>
                                </div>
                                <button onClick={() => setShowPanel(false)} className="text-gray-400 hover:text-gray-600">
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Notifications List */}
                            <div className="flex-1 overflow-y-auto">
                                {notifications.length === 0 ? (
                                    <div className="p-8 text-center">
                                        <Bell className="mx-auto text-gray-300 mb-4" size={48} />
                                        <p className="text-gray-500">No notifications yet</p>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-gray-100">
                                        {notifications.map((notif) => (
                                            <div
                                                key={notif.id}
                                                onClick={() => markAsRead(notif.id)}
                                                className={`p-4 hover:bg-gray-50 transition cursor-pointer ${!notif.read ? 'bg-blue-50' : ''
                                                    }`}
                                            >
                                                <div className="flex items-start gap-3">
                                                    {getIcon(notif.type)}
                                                    <div className="flex-1">
                                                        <h3 className="font-semibold text-gray-900 text-sm mb-1">{notif.title}</h3>
                                                        <p className="text-sm text-gray-600 mb-2">{notif.message}</p>
                                                        <p className="text-xs text-gray-400">
                                                            {notif.timestamp.toLocaleString('en-US', {
                                                                hour: '2-digit',
                                                                minute: '2-digit',
                                                                month: 'short',
                                                                day: 'numeric'
                                                            })}
                                                        </p>
                                                        {notif.action && (
                                                            <a
                                                                href={notif.action.url}
                                                                className="inline-block mt-2 text-sm text-accent-violet hover:underline"
                                                            >
                                                                {notif.action.label} →
                                                            </a>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            {notifications.length > 0 && (
                                <div className="p-4 border-t border-gray-200">
                                    <button
                                        onClick={clearAll}
                                        className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm font-medium"
                                    >
                                        Clear All
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </NotificationContext.Provider>
    );
};

export const useNotifications = () => {
    const context = useContext(NotificationContext);
    if (!context) {
        throw new Error('useNotifications must be used within NotificationProvider');
    }
    return context;
};

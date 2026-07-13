import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getMyNotifications, getUnreadCount, markAsRead, markAllAsRead } from '../../api/notificationApi';

export default function NotificationDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const drawerRef = useRef(null);
  const navigate = useNavigate();

  const fetchUnreadCount = async () => {
    try {
      const data = await getUnreadCount();
      setUnreadCount(data?.count || 0);
    } catch (err) {
      console.error("Failed to fetch unread count", err);
    }
  };

  const fetchNotifications = async () => {
    try {
      setLoading(true);
      const data = await getMyNotifications();
      setNotifications(data || []);
      setUnreadCount(data?.filter(n => !n.isRead).length || 0);
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 60000); // Poll every minute
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (isOpen) {
      fetchNotifications();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleMarkAsRead = async (id) => {
    try {
      await markAsRead(id);
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, isRead: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (err) {
      console.error("Failed to mark as read", err);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead();
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (err) {
      console.error("Failed to mark all as read", err);
    }
  };

  const handleNotificationClick = (notification) => {
    if (!notification.isRead) {
      handleMarkAsRead(notification._id);
    }
    
    if (notification.relatedEntityId) {
       // Just close drawer for now, navigation could be added based on type
       setIsOpen(false);
    }
  };

  const formatRelativeTime = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return `${Math.floor(diffInSeconds / 86400)}d ago`;
  };

  const getPriorityIcon = (priority, type) => {
    if (type === 'campaign') return <span className="material-symbols-outlined text-blue-500">campaign</span>;
    if (priority === 'high') return <span className="material-symbols-outlined text-red-500">error</span>;
    if (priority === 'low') return <span className="material-symbols-outlined text-slate-400">info</span>;
    return <span className="material-symbols-outlined text-[#1DB887]">notifications</span>;
  };

  return (
    <div className="relative" ref={drawerRef}>
      {/* Bell Icon with Badge */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl hover:bg-primary/5 transition-colors flex items-center justify-center text-primary/60 hover:text-primary"
        aria-label="Notifications"
      >
        <span className="material-symbols-outlined">notifications</span>
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 bg-red-500 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Drawer */}
      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-primary/10 overflow-hidden z-[100] animate-in slide-in-from-top-2 duration-200">
          <div className="p-4 border-b border-primary/5 flex justify-between items-center bg-surface-container-lowest">
            <div>
              <h3 className="font-['Bricolage_Grotesque'] font-bold text-primary">Notifications</h3>
              <p className="text-[10px] text-primary/40 uppercase tracking-widest font-black">
                {unreadCount} unread
              </p>
            </div>
            {unreadCount > 0 && (
              <button 
                onClick={handleMarkAllAsRead}
                className="text-xs font-bold text-[#1DB887] hover:underline"
              >
                Mark all read
              </button>
            )}
          </div>
          
          <div className="max-h-[400px] overflow-y-auto">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-12 text-primary/30">
                <span className="material-symbols-outlined text-[32px] animate-spin mb-2">refresh</span>
                <span className="text-xs font-bold uppercase tracking-widest">Loading...</span>
              </div>
            ) : notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-primary/30">
                <span className="material-symbols-outlined text-[48px] mb-3 opacity-50">notifications_off</span>
                <span className="text-sm font-bold">You're all caught up!</span>
                <span className="text-xs">No new notifications.</span>
              </div>
            ) : (
              <div className="divide-y divide-primary/5">
                {notifications.map((n) => (
                  <div 
                    key={n._id} 
                    onClick={() => handleNotificationClick(n)}
                    className={`p-4 hover:bg-slate-50 transition-colors cursor-pointer flex gap-3 ${!n.isRead ? 'bg-[#1DB887]/5' : ''}`}
                  >
                    <div className="shrink-0 mt-1">
                      {getPriorityIcon(n.priority, n.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm mb-1 ${!n.isRead ? 'font-bold text-primary' : 'font-medium text-primary/70'}`}>
                        {n.message}
                      </p>
                      <span className="text-[10px] font-bold text-primary/40 uppercase tracking-wider">
                        {formatRelativeTime(n.createdAt)}
                      </span>
                    </div>
                    {!n.isRead && (
                      <div className="w-2 h-2 rounded-full bg-[#1DB887] shrink-0 mt-2"></div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="p-3 border-t border-primary/5 text-center bg-surface-container-lowest">
            <button className="text-xs font-bold text-primary/40 hover:text-primary uppercase tracking-widest transition-colors">
              View All History
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import { ArrowLeft, Bell, Music, Radio, Users, Download, TrendingUp, Gift, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { useState } from 'react';

interface NotificationsScreenProps {
  onBack: () => void;
  onNavigate: (screen: string, data?: any) => void;
}

export function NotificationsScreen({ onBack, onNavigate }: NotificationsScreenProps) {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'new-release',
      icon: Music,
      title: 'New Release',
      message: 'Christina Shusho released "Hallelujah"',
      time: '5m ago',
      read: false,
      color: 'from-blue-500 to-blue-600',
    },
    {
      id: 2,
      type: 'live',
      icon: Radio,
      title: 'Live Now',
      message: 'Radio Maria is streaming Sunday Mass',
      time: '10m ago',
      read: false,
      color: 'from-red-500 to-red-600',
    },
    {
      id: 3,
      type: 'social',
      icon: Users,
      title: 'New Follower',
      message: 'Gospel Choir started following you',
      time: '1h ago',
      read: false,
      color: 'from-purple-500 to-purple-600',
    },
    {
      id: 4,
      type: 'download',
      icon: Download,
      title: 'Download Complete',
      message: '3 songs downloaded successfully',
      time: '2h ago',
      read: true,
      color: 'from-green-500 to-green-600',
    },
    {
      id: 5,
      type: 'trending',
      icon: TrendingUp,
      title: 'Trending Alert',
      message: 'Your playlist reached 1K plays!',
      time: '1d ago',
      read: true,
      color: 'from-orange-500 to-orange-600',
    },
    {
      id: 6,
      type: 'promo',
      icon: Gift,
      title: 'Special Offer',
      message: 'Download premium songs this week',
      time: '2d ago',
      read: true,
      color: 'from-pink-500 to-pink-600',
    },
  ]);

  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const handleMarkAsRead = (id: number) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleDelete = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const filteredNotifications = filter === 'unread' 
    ? notifications.filter(n => !n.read) 
    : notifications;

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 glass glass-border bg-white/80 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <div>
              <h2 className="flex items-center gap-2">
                <Bell className="w-6 h-6" />
                Notifications
              </h2>
              {unreadCount > 0 && (
                <p className="text-sm text-muted-foreground">
                  {unreadCount} unread
                </p>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleMarkAllRead}
              className="text-sm text-[#00FF66] hover:text-[#00DD5A]"
            >
              Mark all read
            </motion.button>
          )}
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full transition-colors ${
              filter === 'all'
                ? 'bg-[#00FF66] text-black'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({notifications.length})
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-full transition-colors ${
              filter === 'unread'
                ? 'bg-[#00FF66] text-black'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Unread ({unreadCount})
          </motion.button>
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 py-4">
          <AnimatePresence mode="popLayout">
            {filteredNotifications.length > 0 ? (
              filteredNotifications.map((notification, index) => {
                const Icon = notification.icon;
                return (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleMarkAsRead(notification.id)}
                    className={`flex items-start gap-3 p-4 rounded-2xl mb-3 cursor-pointer transition-all ${
                      notification.read
                        ? 'bg-gray-50 hover:bg-gray-100'
                        : 'glass glass-border premium-shadow hover:scale-[1.02]'
                    }`}
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${notification.color} rounded-xl flex items-center justify-center flex-shrink-0 premium-shadow`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <p className="font-medium">{notification.title}</p>
                        {!notification.read && (
                          <Badge className="bg-[#00FF66] text-black text-xs px-2">
                            New
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {notification.time}
                      </p>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(notification.id);
                      }}
                      className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                    >
                      <X className="w-4 h-4 text-muted-foreground" />
                    </motion.button>
                  </motion.div>
                );
              })
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12"
              >
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Bell className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="mb-2">No notifications</h3>
                <p className="text-sm text-muted-foreground text-center">
                  You're all caught up! Check back later for updates.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>
    </div>
  );
}

import { Settings, ChevronRight, Upload, Users, Bell, HelpCircle, LogOut, Shield, Mic2 } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';

interface ProfileScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  onLogout: () => void;
}

export function ProfileScreen({ onNavigate, onLogout }: ProfileScreenProps) {
  const stats = [
    { label: 'Songs', value: '142' },
    { label: 'Playlists', value: '12' },
    { label: 'Following', value: '24' },
  ];

  const menuItems = [
    { icon: Mic2, label: 'Artist Hub', screen: 'artist-hub', badge: '🎵' },
    { icon: Users, label: 'Community', screen: 'community' },
    { icon: Bell, label: 'Notifications', screen: 'notifications', badge: '3' },
    { icon: Settings, label: 'Settings', screen: 'settings' },
    { icon: Shield, label: 'Privacy Policy', screen: 'privacy' },
    { icon: HelpCircle, label: 'Help & Support', screen: 'help' },
  ];

  return (
    <ScrollArea className="h-full pb-32">
      <div className="px-6 pt-6">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center mb-8"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center text-3xl mb-4">
            👤
          </div>
          <h2 className="mb-1">John Doe</h2>
          <p className="text-muted-foreground mb-4">john.doe@email.com</p>
          <button
            onClick={() => onNavigate('edit-profile')}
            className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          >
            Edit Profile
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-3 gap-3 mb-8"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="flex flex-col items-center p-4 bg-gray-50 rounded-2xl"
            >
              <p className="text-2xl mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>

        {/* Menu Items */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-2 mb-8"
        >
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25 + index * 0.05 }}
                onClick={() => onNavigate(item.screen)}
                className="flex items-center gap-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-2xl cursor-pointer transition-colors"
              >
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-1 bg-[#00FF66] text-black text-xs rounded-full">
                    {item.badge}
                  </span>
                )}
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Logout */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 p-4 bg-red-50 hover:bg-red-100 text-red-600 rounded-2xl transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Log Out</span>
        </motion.button>
      </div>
    </ScrollArea>
  );
}
import { Home, Search, Library, Radio, User } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'radio', icon: Radio, label: 'Radio' },
    { id: 'library', icon: Library, label: 'Library' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 glass glass-border pb-safe z-40 premium-shadow-lg"
    >
      <div className="flex items-center justify-around px-2 h-16 relative">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="relative flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-xl transition-colors flex-1"
            >
              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 glass-green rounded-xl liquid-glow"
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                />
              )}
              
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                  y: isActive ? -2 : 0,
                }}
                transition={{ type: 'spring', damping: 20 }}
              >
                <Icon
                  className={`w-6 h-6 transition-colors ${
                    isActive ? 'text-[#00FF66]' : 'text-gray-500'
                  }`}
                />
              </motion.div>
              
              <span
                className={`text-xs transition-colors relative z-10 ${
                  isActive ? 'text-[#00FF66]' : 'text-gray-500'
                }`}
              >
                {tab.label}
              </span>
              
              {/* Active Dot */}
              {isActive && (
                <motion.div
                  layoutId="activeDot"
                  className="absolute -bottom-1 w-1 h-1 bg-[#00FF66] rounded-full"
                  transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </motion.div>
  );
}

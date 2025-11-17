import { 
  Bell, Music2, TrendingUp, Clock, Heart, Sparkles, Headphones, 
  Radio, Users, Download, ChevronRight, Play, Mic2
} from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { useState } from 'react';

interface HomeScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function HomeScreen({ onNavigate }: HomeScreenProps) {
  const [refreshing, setRefreshing] = useState(false);
  const y = useMotionValue(0);
  const pullProgress = useTransform(y, [0, 100], [0, 1]);

  const featuredSongs = [
    { id: 1, title: 'Amazing Grace', artist: 'Choir of Hope', type: 'Gospel', plays: '2.3M', duration: '4:32' },
    { id: 2, title: 'Mungu Ni Mwema', artist: 'Christina Shusho', type: 'Gospel', plays: '5.8M', duration: '3:45' },
    { id: 3, title: 'Badr Qaswida', artist: 'Sheikh Ahmad', type: 'Qaswida', plays: '1.2M', duration: '5:12' },
    { id: 4, title: 'Holy Spirit', artist: 'Gospel Singers', type: 'Gospel', plays: '3.1M', duration: '4:05' },
  ];

  const categories = [
    { id: 'gospel', name: 'Gospel', icon: '🙏', color: 'from-blue-500 to-blue-600', count: '2.3K songs' },
    { id: 'choir', name: 'Choir', icon: '🎵', color: 'from-purple-500 to-purple-600', count: '1.8K songs' },
    { id: 'qaswida', name: 'Qaswida', icon: '🕌', color: 'from-green-500 to-green-600', count: '890 songs' },
    { id: 'trending', name: 'Trending', icon: '🔥', color: 'from-orange-500 to-orange-600', count: 'Hot now' },
  ];

  const newReleases = [
    { id: 1, title: 'Blessed Be', artist: 'New Hope Choir', image: '🎼', isNew: true },
    { id: 2, title: 'Hallelujah Praise', artist: 'Faith Voices', image: '🎤', isNew: true },
    { id: 3, title: 'Divine Mercy', artist: 'Sacred Hearts', image: '🎹', isNew: true },
  ];

  const topCharts = [
    { id: 1, rank: 1, title: 'Way Maker', artist: 'Gospel United', change: 'up', plays: '8.2M' },
    { id: 2, rank: 2, title: 'Goodness of God', artist: 'Praise Team', change: 'same', plays: '7.5M' },
    { id: 3, rank: 3, title: 'Reckless Love', artist: 'Worship Now', change: 'up', plays: '6.9M' },
    { id: 4, rank: 4, title: 'Great Are You Lord', artist: 'Choir Supreme', change: 'down', plays: '6.1M' },
  ];

  const recentlyPlayed = [
    { id: 1, title: 'How Great Thou Art', artist: 'Classic Hymns', image: '📖' },
    { id: 2, title: 'Cornerstone', artist: 'Modern Worship', image: '⛪' },
    { id: 3, title: 'In Christ Alone', artist: 'Faith Collective', image: '✝️' },
  ];

  const handlePullRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <ScrollArea className="h-full">
      <motion.div 
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.2}
        onDrag={(e, info) => {
          y.set(info.offset.y);
        }}
        onDragEnd={(e, info) => {
          if (info.offset.y > 80) {
            handlePullRefresh();
          }
          y.set(0);
        }}
        className="px-6 pt-6 pb-32 max-w-full overflow-x-hidden"
      >
        {/* Pull to Refresh Indicator */}
        <motion.div 
          style={{ 
            opacity: pullProgress,
            scale: pullProgress,
          }}
          className="flex justify-center mb-4 -mt-2"
        >
          <motion.div
            animate={{ rotate: refreshing ? 360 : 0 }}
            transition={{ duration: 1, repeat: refreshing ? Infinity : 0, ease: "linear" }}
          >
            <Sparkles className="w-6 h-6 text-[#00FF66]" />
          </motion.div>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-6"
        >
          <div>
            <p className="text-muted-foreground">Welcome back,</p>
            <h2>John Doe</h2>
          </div>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onNavigate('community')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
            >
              <Users className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#00FF66] rounded-full text-[10px] text-black flex items-center justify-center">3</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onNavigate('notifications')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
            >
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#00FF66] rounded-full" />
            </motion.button>
          </div>
        </motion.div>

        {/* Daily Devotion Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ scale: 1.02, rotateY: 2 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onNavigate('devotion')}
          className="bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-3xl p-6 mb-6 cursor-pointer relative overflow-hidden premium-shadow-lg liquid-glow"
        >
          {/* Animated Background Circles */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl"
          />
          
          <div className="relative z-10">
            <div className="flex items-start justify-between mb-3">
              <motion.div 
                className="w-12 h-12 glass-border backdrop-blur-xl rounded-2xl flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-2xl">📖</span>
              </motion.div>
              <Badge className="glass-border backdrop-blur-xl text-black border-0 shadow-lg">Today</Badge>
            </div>
            <h3 className="text-black mb-2">Daily Scripture</h3>
            <p className="text-black/80 text-sm leading-relaxed mb-3">
              "The Lord is my shepherd, I lack nothing..." - Psalm 23:1
            </p>
            <div className="flex items-center gap-2 text-black/70 text-xs">
              <Sparkles className="w-4 h-4" />
              <span>Tap to read more</span>
            </div>
          </div>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="grid grid-cols-3 gap-3 mb-6"
        >
          {[
            { icon: Headphones, label: 'Listening', value: '2.5h', color: 'text-blue-500' },
            { icon: Heart, label: 'Favorites', value: '156', color: 'text-red-500' },
            { icon: Download, label: 'Downloads', value: '42', color: 'text-green-500' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass glass-border rounded-2xl p-4 text-center premium-shadow"
            >
              <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <p>{stat.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3>Browse</h3>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25 + index * 0.05 }}
                whileHover={{ scale: 1.05, rotate: 1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('genre', category)}
                className={`bg-gradient-to-br ${category.color} rounded-2xl p-4 cursor-pointer relative overflow-hidden premium-shadow-lg`}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/20 rounded-full blur-xl"
                />
                <div className="relative z-10">
                  <div className="text-3xl mb-2">{category.icon}</div>
                  <p className="text-white mb-1">{category.name}</p>
                  <p className="text-white/70 text-xs">{category.count}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* New Releases */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#00FF66]" />
              New Releases
            </h3>
            <button
              onClick={() => onNavigate('browse')}
              className="text-sm text-[#00FF66] hover:text-[#00DD5A] flex items-center gap-1"
            >
              See all
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {newReleases.map((song, index) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35 + index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('player', song)}
                className="flex-shrink-0 w-40 glass glass-border rounded-2xl p-3 cursor-pointer premium-shadow"
              >
                <div className="relative mb-3">
                  <motion.div 
                    className="w-full aspect-square glass-green rounded-xl flex items-center justify-center text-4xl premium-shadow liquid-glow"
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {song.image}
                  </motion.div>
                  {song.isNew && (
                    <Badge className="absolute -top-2 -right-2 bg-[#00FF66] text-black text-xs premium-shadow liquid-glow">
                      NEW
                    </Badge>
                  )}
                </div>
                <p className="text-sm truncate mb-1">{song.title}</p>
                <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Top Charts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-orange-500" />
              Top Charts
            </h3>
            <button
              onClick={() => onNavigate('charts')}
              className="text-sm text-[#00FF66] hover:text-[#00DD5A] flex items-center gap-1"
            >
              View all
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            {topCharts.map((song, index) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + index * 0.05 }}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('player', song)}
                className="flex items-center gap-3 p-3 glass glass-border rounded-2xl cursor-pointer premium-shadow transition-all"
              >
                <motion.div 
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    song.rank === 1 ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 liquid-glow' :
                    song.rank === 2 ? 'bg-gradient-to-br from-gray-300 to-gray-500' :
                    song.rank === 3 ? 'bg-gradient-to-br from-orange-400 to-orange-600' :
                    'glass-border'
                  } text-white premium-shadow`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <span className="text-sm">{song.rank}</span>
                </motion.div>
                
                <div className="flex-1 min-w-0">
                  <p className="truncate">{song.title}</p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                    {song.change === 'up' && <TrendingUp className="w-3 h-3 text-green-500" />}
                    {song.change === 'down' && <TrendingUp className="w-3 h-3 text-red-500 rotate-180" />}
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">{song.plays}</p>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 bg-[#00FF66] rounded-full premium-shadow liquid-glow"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigate('player', song);
                  }}
                >
                  <Play className="w-4 h-4 text-black" fill="black" />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Featured Songs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3>Featured Today</h3>
            <button
              onClick={() => onNavigate('browse')}
              className="text-sm text-[#00FF66] hover:text-[#00DD5A]"
            >
              See all
            </button>
          </div>
          <div className="space-y-3">
            {featuredSongs.map((song, index) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + index * 0.05 }}
                whileHover={{ scale: 1.02, x: 5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('player', song)}
                className="flex items-center gap-3 p-3 glass glass-border rounded-2xl cursor-pointer premium-shadow transition-all group"
              >
                <div className="relative w-14 h-14 glass-green rounded-xl flex items-center justify-center flex-shrink-0 premium-shadow">
                  <Music2 className="w-6 h-6 text-[#00FF66]" />
                  <motion.div
                    className="absolute inset-0 glass-green rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity liquid-glow"
                    whileHover={{ scale: 1.1 }}
                  >
                    <Play className="w-5 h-5 text-[#00FF66]" fill="#00FF66" />
                  </motion.div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate">{song.title}</p>
                  <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">{song.plays} plays</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{song.duration}</span>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  {song.type}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recently Played */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
        >
          <h3 className="mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-500" />
            Recently Played
          </h3>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {recentlyPlayed.map((song, index) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('player', song)}
                className="flex-shrink-0 w-32 glass glass-border rounded-2xl p-3 cursor-pointer premium-shadow transition-all"
              >
                <motion.div 
                  className="w-full aspect-square glass-border rounded-xl flex items-center justify-center text-3xl mb-2 premium-shadow"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {song.image}
                </motion.div>
                <p className="text-xs truncate mb-1">{song.title}</p>
                <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6"
        >
          <h3 className="mb-4">Quick Access</h3>
          <div className="grid grid-cols-3 gap-3">
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('liked')}
              className="flex flex-col items-center gap-2 p-4 glass glass-border rounded-2xl premium-shadow transition-all"
            >
              <motion.div 
                className="w-12 h-12 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center premium-shadow"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Heart className="w-6 h-6 text-white" />
              </motion.div>
              <span className="text-xs text-center">Liked Songs</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('radio')}
              className="flex flex-col items-center gap-2 p-4 glass glass-border rounded-2xl premium-shadow transition-all"
            >
              <motion.div 
                className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full flex items-center justify-center premium-shadow"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Radio className="w-6 h-6 text-white" />
              </motion.div>
              <span className="text-xs text-center">Radio</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05, y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('trending')}
              className="flex flex-col items-center gap-2 p-4 glass glass-border rounded-2xl premium-shadow transition-all"
            >
              <motion.div 
                className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center premium-shadow"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <TrendingUp className="w-6 h-6 text-white" />
              </motion.div>
              <span className="text-xs text-center">Trending</span>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </ScrollArea>
  );
}
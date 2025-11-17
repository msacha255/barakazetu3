import { Music, ListMusic, Download, Heart, Clock, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';

interface LibraryScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function LibraryScreen({ onNavigate }: LibraryScreenProps) {
  const libraryItems = [
    { id: 1, icon: Heart, title: 'Liked Songs', count: 142, color: 'from-red-500 to-pink-500' },
    { id: 2, icon: Download, title: 'Downloads', count: 28, color: 'from-green-500 to-emerald-500' },
    { id: 3, icon: Clock, title: 'Recently Played', count: 56, color: 'from-blue-500 to-cyan-500' },
    { id: 4, icon: Music, title: 'Albums', count: 15, color: 'from-purple-500 to-violet-500' },
  ];

  const playlists = [
    { id: 1, name: 'Morning Worship', songs: 24, image: '🙏' },
    { id: 2, name: 'Favorite Gospel', songs: 32, image: '✨' },
    { id: 3, name: 'Qaswida Collection', songs: 18, image: '🕌' },
    { id: 4, name: 'Sunday Service', songs: 45, image: '⛪' },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <h2>Your Library</h2>
          <button
            onClick={() => onNavigate('create-playlist')}
            className="p-2 bg-[#00FF66] hover:bg-[#00DD5A] rounded-full transition-colors"
          >
            <Plus className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Quick Access Cards */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {libraryItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate(item.title.toLowerCase().replace(/ /g, '-'))}
                className={`bg-gradient-to-br ${item.color} rounded-2xl p-4 cursor-pointer transition-all premium-shadow`}
              >
                <Icon className="w-8 h-8 text-white mb-2" />
                <p className="text-white text-sm mb-1">{item.title}</p>
                <p className="text-white/80 text-xs">{item.count} songs</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6">
          {/* Playlists Section */}
          <div className="flex items-center justify-between mb-4">
            <h3>My Playlists</h3>
            <button
              onClick={() => onNavigate('create-playlist')}
              className="text-sm text-[#00FF66] hover:text-[#00DD5A]"
            >
              Create new
            </button>
          </div>

          <div className="space-y-3">
            {playlists.map((playlist, index) => (
              <motion.div
                key={playlist.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                onClick={() => onNavigate('playlist', playlist)}
                className="flex items-center gap-4 p-3 bg-gray-50 hover:bg-gray-100 rounded-2xl cursor-pointer transition-colors"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 rounded-xl flex items-center justify-center text-3xl">
                  {playlist.image}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="truncate mb-1">{playlist.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {playlist.songs} songs
                  </p>
                </div>
                <ListMusic className="w-5 h-5 text-muted-foreground" />
              </motion.div>
            ))}
          </div>

          {/* Artists Section */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3>Following Artists</h3>
              <button className="text-sm text-[#00FF66] hover:text-[#00DD5A]">
                See all
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {['Christina Shusho', 'Gospel Choir', 'Sheikh Ahmad'].map((artist, index) => (
                <motion.div
                  key={artist}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  onClick={() => onNavigate('artist', { name: artist })}
                  className="cursor-pointer"
                >
                  <div className="w-full aspect-square bg-gradient-to-br from-gray-200 to-gray-300 rounded-full mb-2" />
                  <p className="text-sm text-center truncate">{artist}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}

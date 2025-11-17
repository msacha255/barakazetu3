import { ArrowLeft, Heart, Play, Download, MoreVertical, Shuffle, Music2, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface LikedSongsScreenProps {
  onBack: () => void;
  onNavigate: (screen: string, data?: any) => void;
}

export function LikedSongsScreen({ onBack, onNavigate }: LikedSongsScreenProps) {
  const [sortBy, setSortBy] = useState<'recent' | 'title' | 'artist'>('recent');

  const likedSongs = [
    { id: 1, title: 'Amazing Grace', artist: 'Choir of Hope', album: 'Hymns of Faith', duration: '4:32', genre: 'Gospel', likedAt: '2 days ago' },
    { id: 2, title: 'Mungu Ni Mwema', artist: 'Christina Shusho', album: 'Praise Collection', duration: '3:45', genre: 'Gospel', likedAt: '3 days ago' },
    { id: 3, title: 'Badr Qaswida', artist: 'Sheikh Ahmad', album: 'Islamic Praise', duration: '5:12', genre: 'Qaswida', likedAt: '5 days ago' },
    { id: 4, title: 'Holy Spirit', artist: 'Gospel Singers', album: 'Worship Now', duration: '4:05', genre: 'Gospel', likedAt: '1 week ago' },
    { id: 5, title: 'Way Maker', artist: 'Gospel United', album: 'Miracles', duration: '4:18', genre: 'Gospel', likedAt: '1 week ago' },
    { id: 6, title: 'Goodness of God', artist: 'Praise Team', album: 'Forever', duration: '4:45', genre: 'Praise', likedAt: '2 weeks ago' },
    { id: 7, title: 'Cornerstone', artist: 'Modern Worship', album: 'Faith Songs', duration: '5:20', genre: 'Worship', likedAt: '2 weeks ago' },
    { id: 8, title: 'How Great Thou Art', artist: 'Classic Hymns', album: 'Timeless', duration: '4:50', genre: 'Hymn', likedAt: '3 weeks ago' },
  ];

  const handlePlayAll = () => {
    toast.success('Playing all liked songs');
  };

  const handleShuffle = () => {
    toast.success('Shuffling liked songs');
  };

  const handleDownloadAll = () => {
    toast.success('Downloading all liked songs...');
  };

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
                <Heart className="w-6 h-6 text-red-500" fill="#ef4444" />
                Liked Songs
              </h2>
              <p className="text-sm text-muted-foreground">
                {likedSongs.length} songs
              </p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownloadAll}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Download className="w-5 h-5" />
          </motion.button>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handlePlayAll}
            className="flex-1 flex items-center justify-center gap-2 h-12 bg-[#00FF66] hover:bg-[#00DD5A] rounded-full text-black transition-colors"
          >
            <Play className="w-5 h-5" fill="black" />
            Play All
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleShuffle}
            className="flex-1 flex items-center justify-center gap-2 h-12 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
          >
            <Shuffle className="w-5 h-5" />
            Shuffle
          </motion.button>
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 py-4">
          {/* Sort Options */}
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {[
              { value: 'recent', label: 'Recently Added' },
              { value: 'title', label: 'Title' },
              { value: 'artist', label: 'Artist' },
            ].map((option) => (
              <motion.button
                key={option.value}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSortBy(option.value as any)}
                className={`px-4 py-2 rounded-full text-sm transition-colors flex-shrink-0 ${
                  sortBy === option.value
                    ? 'bg-[#00FF66] text-black'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </motion.button>
            ))}
          </div>

          {/* Songs List */}
          <div className="space-y-2">
            {likedSongs.map((song, index) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.01, x: 5 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onNavigate('player', song)}
                className="flex items-center gap-3 p-3 glass glass-border rounded-2xl cursor-pointer premium-shadow transition-all group"
              >
                {/* Song Number / Play Button */}
                <div className="relative w-12 h-12 glass-green rounded-xl flex items-center justify-center flex-shrink-0 premium-shadow">
                  <span className="group-hover:hidden">{index + 1}</span>
                  <Play className="w-5 h-5 text-[#00FF66] hidden group-hover:block" fill="#00FF66" />
                </div>

                {/* Song Info */}
                <div className="flex-1 min-w-0">
                  <p className="truncate mb-1">{song.title}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                    <Badge variant="outline" className="text-xs">
                      {song.genre}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{song.duration}</span>
                    <span className="text-xs text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">Liked {song.likedAt}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toast.success('Downloading song...');
                    }}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <Download className="w-4 h-4 text-muted-foreground" />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      toast.info('Opening options...');
                    }}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <MoreVertical className="w-4 h-4 text-muted-foreground" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Empty State (if no songs) */}
          {likedSongs.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12"
            >
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Heart className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="mb-2">No liked songs yet</h3>
              <p className="text-sm text-muted-foreground text-center mb-6">
                Start liking songs to build your collection
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('search')}
                className="px-6 py-3 bg-[#00FF66] hover:bg-[#00DD5A] rounded-full text-black transition-colors"
              >
                Browse Music
              </motion.button>
            </motion.div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

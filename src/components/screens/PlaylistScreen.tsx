import { ArrowLeft, Play, Heart, Download, Share2, MoreVertical, Music2 } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';

interface PlaylistScreenProps {
  onBack: () => void;
  onNavigate: (screen: string, data?: any) => void;
  playlist?: any;
}

export function PlaylistScreen({ onBack, onNavigate, playlist }: PlaylistScreenProps) {
  const playlistData = playlist || {
    name: 'Morning Worship',
    songs: 24,
    duration: '1h 45m',
    image: '🙏',
  };

  const songs = [
    { id: 1, title: 'Amazing Grace', artist: 'Choir of Hope', duration: '4:32' },
    { id: 2, title: 'Mungu Ni Mwema', artist: 'Christina Shusho', duration: '5:18' },
    { id: 3, title: 'How Great Thou Art', artist: 'Gospel Choir', duration: '3:45' },
    { id: 4, title: 'Blessed Assurance', artist: 'Praise Team', duration: '4:12' },
    { id: 5, title: 'What a Friend', artist: 'Worship Collective', duration: '3:58' },
    { id: 6, title: 'Holy Spirit', artist: 'Faith Voices', duration: '5:02' },
  ];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header with Background */}
      <div className="bg-gradient-to-b from-[#00FF66] to-[#00CC52] px-6 pt-8 pb-6">
        <button
          onClick={onBack}
          className="p-2 -ml-2 mb-6 hover:bg-black/10 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-black" />
        </button>

        <div className="flex gap-4 items-end">
          <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-6xl shadow-xl">
            {playlistData.image}
          </div>
          <div className="flex-1 pb-2">
            <p className="text-black/70 text-sm mb-1">Playlist</p>
            <h2 className="text-black mb-2">{playlistData.name}</h2>
            <p className="text-black/70 text-sm">
              {playlistData.songs} songs • {playlistData.duration}
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 py-4 border-b border-border">
        <div className="flex items-center gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 h-12 bg-[#00FF66] hover:bg-[#00DD5A] rounded-full transition-colors">
            <Play className="w-5 h-5 text-black" fill="black" />
            <span className="text-black">Play All</span>
          </button>
          <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
            <Heart className="w-5 h-5" />
          </button>
          <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
            <Download className="w-5 h-5" />
          </button>
          <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="p-3 hover:bg-gray-100 rounded-full transition-colors">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Songs List */}
      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 py-4 space-y-2">
          {songs.map((song, index) => (
            <motion.div
              key={song.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => onNavigate('player', song)}
              className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
            >
              <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                <Music2 className="w-5 h-5 text-gray-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate mb-0.5">{song.title}</p>
                <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground">{song.duration}</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                  }}
                  className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}

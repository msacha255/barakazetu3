import { ArrowLeft, Play, Heart, Download, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface GenreBrowseScreenProps {
  onBack: () => void;
  onNavigate: (screen: string, data?: any) => void;
  genre: any;
}

export function GenreBrowseScreen({ onBack, onNavigate, genre }: GenreBrowseScreenProps) {
  const songs = [
    { id: 1, title: 'Amazing Grace', artist: 'Choir of Hope', plays: '2.3M', duration: '4:32', trending: true },
    { id: 2, title: 'Mungu Ni Mwema', artist: 'Christina Shusho', plays: '5.8M', duration: '3:45', trending: true },
    { id: 3, title: 'Holy Spirit', artist: 'Gospel Singers', plays: '3.1M', duration: '4:05', trending: false },
    { id: 4, title: 'Way Maker', artist: 'Gospel United', plays: '8.2M', duration: '4:18', trending: true },
    { id: 5, title: 'Goodness of God', artist: 'Praise Team', plays: '7.5M', duration: '4:45', trending: false },
    { id: 6, title: 'Cornerstone', artist: 'Modern Worship', plays: '6.1M', duration: '5:20', trending: false },
  ];

  const albums = [
    { id: 1, title: 'Hymns of Faith', artist: 'Various Artists', songs: 12, year: 2024 },
    { id: 2, title: 'Praise Collection', artist: 'Gospel United', songs: 15, year: 2024 },
    { id: 3, title: 'Worship Now', artist: 'Modern Praise', songs: 10, year: 2023 },
  ];

  const artists = [
    { id: 1, name: 'Christina Shusho', followers: '234K', songs: 45 },
    { id: 2, name: 'Gospel Choir United', followers: '128K', songs: 78 },
    { id: 3, name: 'Praise Team', followers: '156K', songs: 34 },
  ];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 glass glass-border bg-white/80 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          <div>
            <h2>{genre?.name || 'Browse'}</h2>
            <p className="text-sm text-muted-foreground">
              {genre?.count || 'Explore music'}
            </p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="songs" className="flex-1 flex flex-col">
        <TabsList className="w-full justify-start px-6 bg-transparent border-b">
          <TabsTrigger value="songs">Songs</TabsTrigger>
          <TabsTrigger value="albums">Albums</TabsTrigger>
          <TabsTrigger value="artists">Artists</TabsTrigger>
        </TabsList>

        <TabsContent value="songs" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            <div className="px-6 py-4 space-y-3">
              {songs.map((song, index) => (
                <motion.div
                  key={song.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onNavigate('player', song)}
                  className="flex items-center gap-3 p-3 glass glass-border rounded-2xl cursor-pointer premium-shadow transition-all"
                >
                  <div className="w-14 h-14 glass-green rounded-xl flex items-center justify-center">
                    <Play className="w-6 h-6 text-[#00FF66]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="truncate">{song.title}</p>
                      {song.trending && <TrendingUp className="w-4 h-4 text-orange-500" />}
                    </div>
                    <p className="text-sm text-muted-foreground truncate mb-1">{song.artist}</p>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{song.duration}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{song.plays} plays</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <Heart className="w-4 h-4 text-muted-foreground" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => e.stopPropagation()}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <Download className="w-4 h-4 text-muted-foreground" />
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="albums" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            <div className="px-6 py-4 space-y-3">
              {albums.map((album, index) => (
                <motion.div
                  key={album.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 p-3 glass glass-border rounded-2xl cursor-pointer premium-shadow"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 rounded-xl flex items-center justify-center text-2xl">
                    💿
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate mb-1">{album.title}</p>
                    <p className="text-sm text-muted-foreground truncate">{album.artist}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline" className="text-xs">{album.songs} songs</Badge>
                      <span className="text-xs text-muted-foreground">{album.year}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>

        <TabsContent value="artists" className="flex-1 mt-0">
          <ScrollArea className="h-full pb-32">
            <div className="px-6 py-4 space-y-3">
              {artists.map((artist, index) => (
                <motion.div
                  key={artist.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center gap-3 p-3 glass glass-border rounded-2xl cursor-pointer premium-shadow"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center text-2xl">
                    🎤
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate mb-1">{artist.name}</p>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{artist.followers} followers</span>
                      <span>•</span>
                      <span>{artist.songs} songs</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-[#00FF66] hover:bg-[#00DD5A] rounded-full text-sm text-black"
                  >
                    Follow
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}

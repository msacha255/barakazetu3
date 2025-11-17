import { 
  ChevronDown, Heart, Share2, MoreVertical, Repeat, Shuffle, SkipBack, Play, Pause, SkipForward, 
  Download, Radio, ListMusic, Clock, Settings, Volume2, Mic2, Airplay, X, MessageCircle
} from 'lucide-react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'motion/react';
import { useState, useRef } from 'react';
import { Slider } from '../ui/slider';
import { ScrollArea } from '../ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '../ui/sheet';
import { Switch } from '../ui/switch';
import { Comments } from '../Comments';

interface PlayerScreenProps {
  onClose: () => void;
  song?: any;
}

export function PlayerScreen({ onClose, song }: PlayerScreenProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [progress, setProgress] = useState([35]);
  const [volume, setVolume] = useState([75]);
  const [repeatMode, setRepeatMode] = useState<'off' | 'all' | 'one'>('off');
  const [isShuffled, setIsShuffled] = useState(false);
  const [showLyrics, setShowLyrics] = useState(false);
  const [showQueue, setShowQueue] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const y = useMotionValue(0);
  const opacity = useTransform(y, [0, 300], [1, 0]);
  const backdropBlur = useTransform(y, [0, 300], [20, 0]);

  const currentSong = song || {
    title: 'Amazing Grace',
    artist: 'Choir of Hope',
    album: 'Hymns of Praise',
    duration: '4:32',
    currentTime: '1:35',
    genre: 'Gospel',
    year: '2024',
  };

  const queue = [
    { id: 2, title: 'How Great Thou Art', artist: 'Gospel Singers', duration: '3:45' },
    { id: 3, title: 'Mungu Ni Mwema', artist: 'Christina Shusho', duration: '4:12' },
    { id: 4, title: 'Blessed Assurance', artist: 'Choir of Angels', duration: '3:58' },
  ];

  const lyrics = [
    { time: '0:00', text: 'Amazing grace, how sweet the sound' },
    { time: '0:15', text: 'That saved a wretch like me' },
    { time: '0:30', text: 'I once was lost, but now am found' },
    { time: '0:45', text: 'Was blind, but now I see' },
    { time: '1:00', text: '' },
    { time: '1:15', text: '\'Twas grace that taught my heart to fear' },
    { time: '1:30', text: 'And grace my fears relieved' },
    { time: '1:45', text: 'How precious did that grace appear' },
    { time: '2:00', text: 'The hour I first believed' },
  ];

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.y > 200) {
      onClose();
    }
  };

  const toggleRepeat = () => {
    if (repeatMode === 'off') setRepeatMode('all');
    else if (repeatMode === 'all') setRepeatMode('one');
    else setRepeatMode('off');
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.8)',
          backdropFilter: `blur(${backdropBlur}px)`,
        }}
        onClick={onClose}
      />
      
      <motion.div
        ref={containerRef}
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 500 }}
        dragElastic={{ top: 0, bottom: 0.7 }}
        onDragEnd={handleDragEnd}
        style={{ y, opacity }}
        transition={{ type: 'spring', damping: 35, stiffness: 400 }}
        className="fixed inset-x-0 bottom-0 top-0 glass-dark text-white z-50 flex flex-col rounded-t-[2rem] overflow-hidden premium-shadow-lg"
        style={{
          background: 'linear-gradient(to bottom, rgba(15, 15, 15, 0.95), rgba(0, 0, 0, 0.98))',
        }}
      >
        {/* Drag Indicator */}
        <div className="w-full flex justify-center pt-2 pb-1">
          <motion.div 
            className="w-12 h-1 glass-border rounded-full premium-shadow"
            whileHover={{ scale: 1.2, width: 60 }}
            transition={{ type: "spring", stiffness: 300 }}
          />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-4 pb-2">
          <motion.button
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 glass-border backdrop-blur-xl rounded-full transition-all premium-shadow"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.button>
          <div className="text-center flex-1">
            <p className="text-xs text-white/50">PLAYING FROM</p>
            <p className="text-sm">Featured Today</p>
          </div>
          <motion.button 
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowSettings(true)}
            className="p-2 glass-border backdrop-blur-xl rounded-full transition-all premium-shadow"
          >
            <MoreVertical className="w-6 h-6" />
          </motion.button>
        </div>

        <ScrollArea className="flex-1">
          <div className="px-6 pb-6">
            {/* Album Art with Audio Visualizer Effect */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.1, type: 'spring', damping: 20 }}
              className="w-full max-w-sm mx-auto aspect-square mb-8 mt-4 relative"
            >
              {/* Pulsing Background Effect */}
              <motion.div
                animate={{
                  scale: isPlaying ? [1, 1.1, 1] : 1,
                  opacity: isPlaying ? [0.4, 0.7, 0.4] : 0.3,
                  rotate: isPlaying ? [0, 5, -5, 0] : 0,
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute inset-0 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-3xl blur-3xl liquid-glow"
              />
              
              {/* Main Album Art */}
              <motion.div 
                className="relative w-full h-full bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-3xl premium-shadow-lg flex items-center justify-center overflow-hidden glass-border"
                whileHover={{ scale: 1.02, rotate: 2 }}
                transition={{ type: 'spring', damping: 20 }}
              >
                <div className="text-8xl">🎵</div>
                
                {/* Animated Bars Overlay */}
                {isPlaying && (
                  <div className="absolute bottom-0 left-0 right-0 h-16 flex items-end justify-center gap-1 px-8 pb-4">
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 bg-white/30 rounded-full"
                        animate={{
                          height: isPlaying ? [
                            Math.random() * 40 + 10,
                            Math.random() * 50 + 15,
                            Math.random() * 40 + 10,
                          ] : 10,
                        }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.05,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            </motion.div>

            {/* Song Info & Actions */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-6"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1 min-w-0">
                  <h1 className="mb-1 truncate">{currentSong.title}</h1>
                  <p className="text-white/70 truncate">{currentSong.artist}</p>
                  <p className="text-xs text-white/50 mt-1">{currentSong.album}</p>
                </div>
                <div className="flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsLiked(!isLiked)}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <Heart
                      className={`w-6 h-6 ${isLiked ? 'fill-[#00FF66] text-[#00FF66]' : ''}`}
                    />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                  >
                    <Download className="w-6 h-6" />
                  </motion.button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="flex items-center gap-4 text-xs text-white/50">
                <span>{currentSong.genre}</span>
                <span>•</span>
                <span>{currentSong.year}</span>
                <span>•</span>
                <span>1.2M plays</span>
              </div>
            </motion.div>

            {/* Progress Bar */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mb-6"
            >
              <Slider
                value={progress}
                onValueChange={setProgress}
                max={100}
                step={1}
                className="mb-2"
              />
              <div className="flex items-center justify-between text-xs text-white/70">
                <span>{currentSong.currentTime}</span>
                <span>{currentSong.duration}</span>
              </div>
            </motion.div>

            {/* Main Controls */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mb-6"
            >
              <div className="flex items-center justify-between mb-6">
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsShuffled(!isShuffled)}
                  className={`p-3 hover:bg-white/10 rounded-full transition-colors ${isShuffled ? 'text-[#00FF66]' : 'text-white/70'}`}
                >
                  <Shuffle className="w-5 h-5" />
                </motion.button>
                
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 hover:bg-white/10 rounded-full transition-colors"
                >
                  <SkipBack className="w-7 h-7" />
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="p-6 bg-white hover:bg-white/90 rounded-full transition-colors shadow-2xl"
                >
                  {isPlaying ? (
                    <Pause className="w-10 h-10 text-black" fill="black" />
                  ) : (
                    <Play className="w-10 h-10 text-black" fill="black" />
                  )}
                </motion.button>
                
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 hover:bg-white/10 rounded-full transition-colors"
                >
                  <SkipForward className="w-7 h-7" />
                </motion.button>
                
                <motion.button 
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={toggleRepeat}
                  className={`p-3 hover:bg-white/10 rounded-full transition-colors relative ${repeatMode !== 'off' ? 'text-[#00FF66]' : 'text-white/70'}`}
                >
                  <Repeat className="w-5 h-5" />
                  {repeatMode === 'one' && (
                    <span className="absolute top-1 right-1 w-3 h-3 bg-[#00FF66] rounded-full text-[8px] text-black flex items-center justify-center">1</span>
                  )}
                </motion.button>
              </div>

              {/* Volume Control */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="flex items-center gap-3 px-2"
              >
                <Volume2 className="w-4 h-4 text-white/70" />
                <Slider
                  value={volume}
                  onValueChange={setVolume}
                  max={100}
                  step={1}
                  className="flex-1"
                />
                <span className="text-xs text-white/70 w-8">{volume[0]}%</span>
              </motion.div>
            </motion.div>

            {/* Secondary Actions */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="grid grid-cols-4 gap-3 mb-6"
            >
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowLyrics(true)}
                className="flex flex-col items-center gap-2 p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors"
              >
                <Mic2 className="w-5 h-5" />
                <span className="text-xs">Lyrics</span>
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowQueue(true)}
                className="flex flex-col items-center gap-2 p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors"
              >
                <ListMusic className="w-5 h-5" />
                <span className="text-xs">Queue</span>
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors"
              >
                <Share2 className="w-5 h-5" />
                <span className="text-xs">Share</span>
              </motion.button>
              
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex flex-col items-center gap-2 p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-colors"
              >
                <Airplay className="w-5 h-5" />
                <span className="text-xs">Cast</span>
              </motion.button>
            </motion.div>
          </div>
        </ScrollArea>
      </motion.div>

      {/* Lyrics Sheet */}
      <Sheet open={showLyrics} onOpenChange={setShowLyrics}>
        <SheetContent side="bottom" className="h-[80vh] bg-gradient-to-b from-gray-900 to-black text-white border-t border-white/10">
          <SheetHeader>
            <SheetTitle className="text-white">Lyrics</SheetTitle>
            <SheetDescription className="text-white/70">
              Follow along with the lyrics
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="h-full mt-6">
            <div className="space-y-6 pb-20">
              {lyrics.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`${index === 2 ? 'text-white' : 'text-white/50'} text-center transition-all duration-300`}
                >
                  <p className="text-xs text-[#00FF66] mb-1">{line.time}</p>
                  <p className="text-lg">{line.text}</p>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Queue Sheet */}
      <Sheet open={showQueue} onOpenChange={setShowQueue}>
        <SheetContent side="bottom" className="h-[80vh] bg-gradient-to-b from-gray-900 to-black text-white border-t border-white/10">
          <SheetHeader>
            <SheetTitle className="text-white flex items-center justify-between">
              <span>Up Next</span>
              <button className="text-xs text-[#00FF66] hover:text-[#00DD5A]">Clear</button>
            </SheetTitle>
            <SheetDescription className="text-white/70">
              Manage your playback queue
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="h-full mt-6">
            <div className="space-y-2 pb-20">
              {/* Currently Playing */}
              <div className="mb-6">
                <p className="text-xs text-white/50 mb-2">NOW PLAYING</p>
                <div className="flex items-center gap-3 p-3 bg-[#00FF66]/10 rounded-2xl border border-[#00FF66]/20">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-xl flex items-center justify-center">
                    <span className="text-xl">🎵</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate">{currentSong.title}</p>
                    <p className="text-sm text-white/70 truncate">{currentSong.artist}</p>
                  </div>
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="text-[#00FF66]"
                  >
                    <Radio className="w-5 h-5" />
                  </motion.div>
                </div>
              </div>

              {/* Queue Items */}
              <p className="text-xs text-white/50 mb-2">NEXT IN QUEUE</p>
              {queue.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 p-3 hover:bg-white/5 rounded-2xl transition-colors group"
                >
                  <span className="text-sm text-white/50 w-6">{index + 1}</span>
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
                    <span>🎵</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="truncate">{item.title}</p>
                    <p className="text-sm text-white/70 truncate">{item.artist}</p>
                  </div>
                  <span className="text-xs text-white/50">{item.duration}</span>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <X className="w-4 h-4 text-white/50 hover:text-white" />
                  </button>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </SheetContent>
      </Sheet>

      {/* Settings Sheet */}
      <Sheet open={showSettings} onOpenChange={setShowSettings}>
        <SheetContent side="bottom" className="h-[60vh] bg-gradient-to-b from-gray-900 to-black text-white border-t border-white/10">
          <SheetHeader>
            <SheetTitle className="text-white">Audio Settings</SheetTitle>
            <SheetDescription className="text-white/70">
              Customize your audio experience
            </SheetDescription>
          </SheetHeader>
          <div className="space-y-6 mt-6">
            <div className="flex items-center justify-between">
              <div>
                <p>Audio Quality</p>
                <p className="text-sm text-white/50">High (320kbps)</p>
              </div>
              <Settings className="w-5 h-5 text-white/50" />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p>Crossfade</p>
                <p className="text-sm text-white/50">Smooth transition between songs</p>
              </div>
              <Switch />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p>Gapless Playback</p>
                <p className="text-sm text-white/50">No silence between tracks</p>
              </div>
              <Switch defaultChecked />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p>Sleep Timer</p>
                <p className="text-sm text-white/50">Stop playback after 30 min</p>
              </div>
              <Clock className="w-5 h-5 text-white/50" />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <p>Equalizer</p>
                <p className="text-sm text-white/50">Customize your sound</p>
              </div>
              <button className="px-4 py-2 bg-[#00FF66] text-black rounded-full text-sm">
                Open
              </button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Comments Sheet */}
      <Sheet open={showComments} onOpenChange={setShowComments}>
        <SheetContent side="bottom" className="h-[80vh] bg-gradient-to-b from-gray-900 to-black text-white border-t border-white/10">
          <SheetHeader>
            <SheetTitle className="text-white">Comments</SheetTitle>
            <SheetDescription className="text-white/70">
              Share your thoughts
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="h-full mt-6">
            <Comments />
          </ScrollArea>
        </SheetContent>
      </Sheet>
    </>
  );
}
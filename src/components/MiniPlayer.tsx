import { Play, Pause, Heart, SkipForward, X } from 'lucide-react';
import { motion, useMotionValue, useTransform } from 'motion/react';
import { useState } from 'react';

interface MiniPlayerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
  onExpand: () => void;
  onClose?: () => void;
  currentSong?: {
    title: string;
    artist: string;
    image: string;
  };
}

export function MiniPlayer({ isPlaying, onTogglePlay, onExpand, onClose, currentSong }: MiniPlayerProps) {
  const [isLiked, setIsLiked] = useState(false);
  const y = useMotionValue(0);
  const opacity = useTransform(y, [0, 100], [1, 0]);

  if (!currentSong) return null;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: 100, opacity: 0 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={0.2}
      onDragEnd={(e, info) => {
        if (info.offset.y > 50) {
          // Could trigger close/minimize here
        }
      }}
      style={{ y, opacity }}
      className="absolute bottom-20 left-0 right-0 mx-4 glass glass-border rounded-2xl shadow-2xl z-50"
      onClick={onExpand}
    >
      {/* Animated Progress Bar */}
      <div className="h-1 bg-gray-200 relative overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-[#00FF66] to-[#00CC52]"
          initial={{ width: '0%' }}
          animate={{ width: '45%' }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="flex items-center gap-3 px-4 py-3">
        {/* Album Art with Animation */}
        <motion.div 
          className="relative w-12 h-12 flex-shrink-0"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-[#00FF66]/30 to-[#00CC52]/30 rounded-xl liquid-glow"
            animate={{
              scale: isPlaying ? [1, 1.15, 1] : 1,
              opacity: isPlaying ? [0.6, 1, 0.6] : 0.5,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          <div className="relative w-full h-full glass-green rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-xl">🎵</span>
          </div>
          
          {/* Playing indicator */}
          {isPlaying && (
            <div className="absolute -bottom-0.5 -right-0.5 flex gap-0.5">
              {[...Array(3)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-0.5 bg-[#00FF66] rounded-full"
                  animate={{
                    height: [4, 8, 4],
                  }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.1,
                    ease: "easeInOut"
                  }}
                />
              ))}
            </div>
          )}
        </motion.div>

        {/* Song Info */}
        <div className="flex-1 min-w-0">
          <motion.p 
            className="truncate"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            key={currentSong.title}
          >
            {currentSong.title}
          </motion.p>
          <motion.p 
            className="text-sm text-muted-foreground truncate"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            key={currentSong.artist}
          >
            {currentSong.artist}
          </motion.p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsLiked(!isLiked);
            }}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <Heart 
              className={`w-5 h-5 transition-colors ${isLiked ? 'fill-red-500 text-red-500' : ''}`}
            />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlay();
            }}
            className="p-3 bg-[#00FF66] hover:bg-[#00DD5A] rounded-full transition-colors shadow-lg"
          >
            <motion.div
              initial={false}
              animate={{ rotate: isPlaying ? 0 : 0 }}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-black" fill="black" />
              ) : (
                <Play className="w-5 h-5 text-black" fill="black" />
              )}
            </motion.div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.stopPropagation();
            }}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <SkipForward className="w-5 h-5" />
          </motion.button>

          {onClose && (
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                onClose();
              }}
              className="p-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-red-500" />
            </motion.button>
          )}
        </div>
      </div>

      {/* Waveform Visualization */}
      {isPlaying && (
        <div className="absolute bottom-0 left-0 right-0 h-16 flex items-end justify-center gap-0.5 px-4 pb-1 pointer-events-none opacity-10">
          {[...Array(40)].map((_, i) => (
            <motion.div
              key={i}
              className="flex-1 bg-[#00FF66] rounded-full"
              animate={{
                height: [
                  Math.random() * 30 + 5,
                  Math.random() * 40 + 10,
                  Math.random() * 30 + 5,
                ],
              }}
              transition={{
                duration: 0.8,
                repeat: Infinity,
                delay: i * 0.02,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
import { ArrowLeft, Radio, Heart, Volume2, Share2, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Slider } from '../ui/slider';

interface RadioPlayerScreenProps {
  onClose: () => void;
  station?: any;
}

export function RadioPlayerScreen({ onClose, station }: RadioPlayerScreenProps) {
  const [volume, setVolume] = useState([75]);
  const [isLiked, setIsLiked] = useState(false);

  const stationData = station || {
    name: 'Radio Maria',
    category: 'Catholic',
    listeners: '12.5K',
  };

  const nowPlaying = {
    show: 'Morning Prayer Hour',
    host: 'Fr. John Smith',
    nextShow: 'Gospel Music Mix',
    nextTime: '10:00 AM',
  };

  return (
    <div className="h-full flex flex-col bg-gradient-to-b from-gray-900 to-black text-white">
      {/* Header */}
      <div className="px-6 pt-8 pb-4">
        <button
          onClick={onClose}
          className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      {/* Station Info */}
      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-48 h-48 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-3xl flex items-center justify-center mb-8 shadow-2xl relative"
        >
          <Radio className="w-24 h-24 text-black" />
          {/* Live Indicator */}
          <div className="absolute -top-3 -right-3 flex items-center gap-2 bg-red-500 px-4 py-2 rounded-full">
            <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-sm">LIVE</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-6"
        >
          <h1 className="mb-2">{stationData.name}</h1>
          <p className="text-white/70 mb-4">{stationData.category} Radio</p>
          <div className="flex items-center justify-center gap-4 text-sm">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-[#00FF66] rounded-full" />
              {stationData.listeners} listening
            </span>
          </div>
        </motion.div>

        {/* Now Playing */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full max-w-sm bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-8"
        >
          <p className="text-white/70 text-sm mb-2">Now Playing</p>
          <h3 className="mb-1">{nowPlaying.show}</h3>
          <p className="text-white/70 text-sm mb-4">with {nowPlaying.host}</p>
          <div className="flex items-center justify-between pt-4 border-t border-white/10">
            <div>
              <p className="text-white/70 text-xs mb-1">Up Next</p>
              <p className="text-sm">{nowPlaying.nextShow}</p>
            </div>
            <span className="text-sm text-[#00FF66]">{nowPlaying.nextTime}</span>
          </div>
        </motion.div>

        {/* Volume Control */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="w-full max-w-sm mb-8"
        >
          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-white/70" />
            <Slider
              value={volume}
              onValueChange={setVolume}
              max={100}
              step={1}
              className="flex-1"
            />
            <span className="text-sm text-white/70 w-10 text-right">{volume[0]}%</span>
          </div>
        </motion.div>

        {/* Actions */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-6"
        >
          <button
            onClick={() => setIsLiked(!isLiked)}
            className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center">
              <Heart
                className={`w-5 h-5 ${isLiked ? 'fill-[#00FF66] text-[#00FF66]' : ''}`}
              />
            </div>
            <span className="text-xs">Like</span>
          </button>
          <button className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center">
              <Share2 className="w-5 h-5" />
            </div>
            <span className="text-xs">Share</span>
          </button>
          <button className="flex flex-col items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <span className="text-xs">Chat</span>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
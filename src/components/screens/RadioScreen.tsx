import { Radio, Play, Heart, Bookmark, Signal, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface RadioScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function RadioScreen({ onNavigate }: RadioScreenProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [favorites, setFavorites] = useState<number[]>([]);

  const radioStations = [
    { id: 1, name: 'Radio Maria', category: 'Catholic', listeners: '12.5K', isLive: true, location: 'Kenya', program: 'Holy Mass' },
    { id: 2, name: 'Radio Imani', category: 'Christian', listeners: '8.2K', isLive: true, location: 'Tanzania', program: 'Morning Prayer' },
    { id: 3, name: 'Upendo FM', category: 'Christian', listeners: '15.3K', isLive: true, location: 'Kenya', program: 'Worship Hour' },
    { id: 4, name: 'Radio Tumaini', category: 'Christian', listeners: '6.7K', isLive: true, location: 'Uganda', program: 'Gospel Music' },
    { id: 5, name: 'Morning Star', category: 'Gospel', listeners: '9.1K', isLive: true, location: 'Kenya', program: 'Praise & Worship' },
    { id: 6, name: 'Wapo FM', category: 'Christian', listeners: '4.5K', isLive: false, location: 'Rwanda', program: 'Off Air' },
    { id: 7, name: 'Radio Vatican', category: 'Catholic', listeners: '11.8K', isLive: true, location: 'Vatican', program: 'Papal Broadcast' },
    { id: 8, name: 'Hope FM', category: 'Gospel', listeners: '7.3K', isLive: true, location: 'Kenya', program: 'Gospel Hits' },
    { id: 9, name: 'Radio Salaam', category: 'Islamic', listeners: '10.2K', isLive: true, location: 'Kenya', program: 'Quran Recitation' },
    { id: 10, name: 'Peace FM', category: 'Islamic', listeners: '5.8K', isLive: true, location: 'Tanzania', program: 'Islamic Teachings' },
  ];

  const categories = ['All', 'Christian', 'Catholic', 'Gospel', 'Islamic'];

  const filteredStations = activeCategory === 'All' 
    ? radioStations 
    : radioStations.filter(station => station.category === activeCategory);

  const handleToggleFavorite = (id: number) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(stationId => stationId !== id)
        : [...prev, id]
    );
    toast.success(favorites.includes(id) ? 'Removed from favorites' : 'Added to favorites');
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="px-6 pt-6 pb-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2>Live Radio</h2>
            <p className="text-sm text-muted-foreground">
              {filteredStations.filter(s => s.isLive).length} stations live now
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Bookmark className="w-5 h-5" />
          </motion.button>
        </div>
        
        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar -mx-6 px-6 pb-2">
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                activeCategory === category
                  ? 'bg-[#00FF66] text-black'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 space-y-3">
          {filteredStations.map((station, index) => {
            const isFavorite = favorites.includes(station.id);
            return (
              <motion.div
                key={station.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.01 }}
                onClick={() => onNavigate('radio-player', station)}
                className="glass glass-border rounded-2xl cursor-pointer premium-shadow transition-all overflow-hidden"
              >
                <div className="flex items-center gap-4 p-4">
                  {/* Station Icon */}
                  <div className="relative flex-shrink-0">
                    <motion.div 
                      whileHover={{ rotate: 15 }}
                      className="w-16 h-16 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-2xl flex items-center justify-center premium-shadow"
                    >
                      <Radio className="w-8 h-8 text-black" />
                    </motion.div>
                    {station.isLive && (
                      <motion.div 
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute -top-1 -right-1 flex items-center gap-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full shadow-lg"
                      >
                        <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                        LIVE
                      </motion.div>
                    )}
                  </div>

                  {/* Station Info */}
                  <div className="flex-1 min-w-0">
                    <p className="truncate mb-1">{station.name}</p>
                    <div className="flex items-center gap-2 flex-wrap mb-2">
                      <Badge variant="outline" className="text-xs">
                        {station.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Signal className="w-3 h-3" />
                        {station.listeners}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {station.location}
                      </div>
                      {station.isLive && (
                        <>
                          <span>•</span>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {station.program}
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleFavorite(station.id);
                      }}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigate('radio-player', station);
                      }}
                      className="p-3 bg-[#00FF66] hover:bg-[#00DD5A] rounded-full transition-colors premium-shadow liquid-glow"
                    >
                      <Play className="w-5 h-5 text-black" fill="black" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {filteredStations.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12"
            >
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Radio className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="mb-2">No stations found</h3>
              <p className="text-sm text-muted-foreground text-center">
                Try selecting a different category
              </p>
            </motion.div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

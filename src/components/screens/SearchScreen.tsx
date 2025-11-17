import { Search, X, TrendingUp, Clock, Mic, Filter, Music, User, Radio as RadioIcon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useRef } from 'react';
import { Input } from '../ui/input';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from '../ui/sheet';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../ui/tabs';

interface SearchScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function SearchScreen({ onNavigate }: SearchScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const inputRef = useRef<HTMLInputElement>(null);

  const trendingSearches = [
    { text: 'Christina Shusho', trend: '+125%', icon: '👩‍🎤' },
    { text: 'Amazing Grace', trend: '+89%', icon: '🎵' },
    { text: 'Qaswida', trend: '+67%', icon: '🕌' },
    { text: 'Radio Maria', trend: '+45%', icon: '📻' },
    { text: 'Gospel Choir', trend: '+34%', icon: '🎤' },
  ];

  const recentSearches = [
    { text: 'Mungu Ni Mwema', type: 'song', time: '2h ago' },
    { text: 'Badr Qaswida', type: 'song', time: '1d ago' },
    { text: 'Upendo FM', type: 'radio', time: '3d ago' },
  ];

  const quickFilters = [
    { id: 'all', label: 'All', icon: Sparkles },
    { id: 'songs', label: 'Songs', icon: Music },
    { id: 'artists', label: 'Artists', icon: User },
    { id: 'radio', label: 'Radio', icon: RadioIcon },
  ];

  const searchSuggestions = [
    { type: 'song', title: 'Amazing Grace', artist: 'Choir of Hope', plays: '2.3M' },
    { type: 'artist', name: 'Christina Shusho', followers: '234K', verified: true },
    { type: 'song', title: 'Mungu Ni Mwema', artist: 'Christina Shusho', plays: '5.8M' },
    { type: 'radio', name: 'Radio Maria', listeners: '12K', live: true },
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      setIsSearching(true);
    } else {
      setIsSearching(false);
    }
  };

  const handleVoiceSearch = () => {
    // Voice search functionality would go here
    console.log('Voice search triggered');
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 glass glass-border bg-white/80 sticky top-0 z-10 premium-shadow">
        <h2 className="mb-4">Search</h2>
        
        {/* Search Input */}
        <div className="relative">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
            <Input
              ref={inputRef}
              type="text"
              placeholder="Songs, artists, albums, radio..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-12 pr-24 h-14 rounded-2xl bg-gray-50 border-0 focus-visible:ring-2 focus-visible:ring-[#00FF66]"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              {searchQuery && (
                <motion.button
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => {
                    setSearchQuery('');
                    setIsSearching(false);
                    inputRef.current?.focus();
                  }}
                  className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              )}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleVoiceSearch}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <Mic className="w-4 h-4 text-[#00FF66]" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setShowFilters(true)}
                className="p-2 hover:bg-gray-200 rounded-full transition-colors"
              >
                <Filter className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Quick Filters */}
        {isSearching && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-2 mt-3 overflow-x-auto pb-2"
          >
            {quickFilters.map((filter) => {
              const Icon = filter.icon;
              return (
                <motion.button
                  key={filter.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors flex-shrink-0 ${
                    activeFilter === filter.id
                      ? 'bg-[#00FF66] text-black'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm">{filter.label}</span>
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6">
          <AnimatePresence mode="wait">
            {isSearching ? (
              /* Search Results */
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="py-4 space-y-4"
              >
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-muted-foreground">
                    Found {searchSuggestions.length} results for "{searchQuery}"
                  </p>
                </div>

                {searchSuggestions.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onNavigate('player', item)}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl cursor-pointer hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 rounded-xl flex items-center justify-center">
                      {item.type === 'song' && <Music className="w-6 h-6 text-[#00FF66]" />}
                      {item.type === 'artist' && <User className="w-6 h-6 text-[#00FF66]" />}
                      {item.type === 'radio' && <RadioIcon className="w-6 h-6 text-[#00FF66]" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      {'title' in item ? (
                        <>
                          <p className="truncate">{item.title}</p>
                          <p className="text-sm text-muted-foreground truncate">{item.artist}</p>
                          <p className="text-xs text-muted-foreground">{item.plays} plays</p>
                        </>
                      ) : 'name' in item && item.type === 'artist' ? (
                        <>
                          <div className="flex items-center gap-2">
                            <p className="truncate">{item.name}</p>
                            {item.verified && (
                              <Badge className="bg-[#00FF66] text-black text-xs px-1">✓</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{item.followers} followers</p>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center gap-2">
                            <p className="truncate">{item.name}</p>
                            {item.live && (
                              <Badge className="bg-red-500 text-white text-xs">LIVE</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{item.listeners} listening</p>
                        </>
                      )}
                    </div>
                    <Badge variant="outline" className="text-xs capitalize">
                      {item.type}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              /* Default Search View */
              <motion.div
                key="default"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {/* Trending Searches */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-6 py-4"
                >
                  <div className="flex items-center gap-2 mb-4">
                    <TrendingUp className="w-5 h-5 text-[#00FF66]" />
                    <h3>Trending Searches</h3>
                  </div>
                  <div className="space-y-2">
                    {trendingSearches.map((search, index) => (
                      <motion.button
                        key={search.text}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSearch(search.text)}
                        className="w-full flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 rounded-xl transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 rounded-full flex items-center justify-center">
                            <span className="text-xl">{search.icon}</span>
                          </div>
                          <span>{search.text}</span>
                        </div>
                        <Badge className="bg-[#00FF66]/10 text-[#00FF66] text-xs">
                          {search.trend}
                        </Badge>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>

                {/* Recent Searches */}
                {recentSearches.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-6"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Clock className="w-5 h-5 text-muted-foreground" />
                      <h3>Recent Searches</h3>
                    </div>
                    <div className="space-y-2">
                      {recentSearches.map((search, index) => (
                        <motion.div
                          key={search.text}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.15 + index * 0.05 }}
                          onClick={() => handleSearch(search.text)}
                          className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl cursor-pointer transition-colors"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                              <Clock className="w-5 h-5 text-muted-foreground" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="truncate">{search.text}</p>
                              <p className="text-xs text-muted-foreground">{search.time}</p>
                            </div>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              // Remove from recent
                            }}
                            className="p-1 hover:bg-gray-200 rounded-full transition-colors"
                          >
                            <X className="w-4 h-4 text-muted-foreground" />
                          </motion.button>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Browse Categories */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mt-8"
                >
                  <h3 className="mb-4">Browse All</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { name: 'Gospel', color: 'from-blue-500 to-blue-600', icon: '🙏' },
                      { name: 'Choir', color: 'from-purple-500 to-purple-600', icon: '🎵' },
                      { name: 'Qaswida', color: 'from-green-500 to-green-600', icon: '🕌' },
                      { name: 'Radio', color: 'from-red-500 to-red-600', icon: '📻' },
                      { name: 'New Releases', color: 'from-pink-500 to-pink-600', icon: '✨' },
                      { name: 'Top Charts', color: 'from-orange-500 to-orange-600', icon: '🏆' },
                    ].map((category, index) => (
                      <motion.div
                        key={category.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onNavigate('genre', category)}
                        className={`bg-gradient-to-br ${category.color} rounded-2xl p-4 h-24 cursor-pointer relative overflow-hidden`}
                      >
                        <motion.div
                          animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.3, 0.5, 0.3],
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/20 rounded-full blur-xl"
                        />
                        <p className="text-white relative z-10">{category.name}</p>
                        <div className="absolute bottom-2 right-2 text-4xl opacity-50">
                          {category.icon}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>

      {/* Filters Sheet */}
      <Sheet open={showFilters} onOpenChange={setShowFilters}>
        <SheetContent side="bottom" className="h-[60vh]">
          <SheetHeader>
            <SheetTitle>Search Filters</SheetTitle>
            <SheetDescription>
              Refine your search results
            </SheetDescription>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            <div>
              <h4 className="mb-3">Type</h4>
              <div className="grid grid-cols-2 gap-2">
                {['Songs', 'Artists', 'Albums', 'Radio'].map((type) => (
                  <button
                    key={type}
                    className="p-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm transition-colors"
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <h4 className="mb-3">Genre</h4>
              <div className="grid grid-cols-2 gap-2">
                {['Gospel', 'Choir', 'Qaswida', 'Hymns'].map((genre) => (
                  <button
                    key={genre}
                    className="p-3 bg-gray-50 hover:bg-gray-100 rounded-xl text-sm transition-colors"
                  >
                    {genre}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}

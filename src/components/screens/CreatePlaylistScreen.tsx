import { ArrowLeft, Image, Save, Plus, Search, Music2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface CreatePlaylistScreenProps {
  onBack: () => void;
}

export function CreatePlaylistScreen({ onBack }: CreatePlaylistScreenProps) {
  const [step, setStep] = useState<'details' | 'songs'>('details');
  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });
  const [selectedSongs, setSelectedSongs] = useState<number[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  const availableSongs = [
    { id: 1, title: 'Amazing Grace', artist: 'Choir of Hope', genre: 'Gospel' },
    { id: 2, title: 'Mungu Ni Mwema', artist: 'Christina Shusho', genre: 'Gospel' },
    { id: 3, title: 'Badr Qaswida', artist: 'Sheikh Ahmad', genre: 'Qaswida' },
    { id: 4, title: 'Holy Spirit', artist: 'Gospel Singers', genre: 'Gospel' },
    { id: 5, title: 'Way Maker', artist: 'Gospel United', genre: 'Gospel' },
    { id: 6, title: 'Goodness of God', artist: 'Praise Team', genre: 'Praise' },
  ];

  const filteredSongs = availableSongs.filter(
    (song) =>
      song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      song.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleToggleSong = (id: number) => {
    setSelectedSongs((prev) =>
      prev.includes(id) ? prev.filter((songId) => songId !== id) : [...prev, id]
    );
  };

  const handleCreate = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter a playlist name');
      return;
    }
    toast.success('Playlist created successfully!');
    onBack();
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 glass glass-border bg-white/80 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <h2>Create Playlist</h2>
          </div>
          {step === 'details' && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setStep('songs')}
              className="text-sm text-[#00FF66] hover:text-[#00DD5A]"
            >
              Next
            </motion.button>
          )}
        </div>

        {/* Step Indicator */}
        <div className="flex gap-2">
          <div className={`flex-1 h-1 rounded-full transition-colors ${step === 'details' || step === 'songs' ? 'bg-[#00FF66]' : 'bg-gray-200'}`} />
          <div className={`flex-1 h-1 rounded-full transition-colors ${step === 'songs' ? 'bg-[#00FF66]' : 'bg-gray-200'}`} />
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 py-6">
          <AnimatePresence mode="wait">
            {step === 'details' ? (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="space-y-6"
              >
                {/* Cover Image */}
                <div>
                  <Label className="mb-3 block">Playlist Cover</Label>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full aspect-square max-w-xs mx-auto bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 rounded-2xl flex flex-col items-center justify-center cursor-pointer border-2 border-dashed border-gray-300 hover:border-[#00FF66] transition-colors"
                  >
                    <Image className="w-12 h-12 text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">Tap to add cover</p>
                  </motion.div>
                </div>

                {/* Playlist Name */}
                <div>
                  <Label htmlFor="name">Playlist Name *</Label>
                  <Input
                    id="name"
                    placeholder="e.g., Sunday Morning Worship"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="h-12 rounded-xl bg-gray-50 border-0 mt-2"
                  />
                </div>

                {/* Description */}
                <div>
                  <Label htmlFor="description">Description (Optional)</Label>
                  <Textarea
                    id="description"
                    placeholder="Tell us about this playlist..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="min-h-24 rounded-xl bg-gray-50 border-0 mt-2"
                  />
                </div>

                {/* Continue Button */}
                <Button
                  onClick={() => setStep('songs')}
                  disabled={!formData.name.trim()}
                  className="w-full h-14 rounded-full bg-[#00FF66] hover:bg-[#00DD5A] text-black"
                >
                  Continue
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="songs"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                {/* Search */}
                <div className="mb-4">
                  <div className="relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      placeholder="Search songs..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-12 h-12 rounded-xl bg-gray-50 border-0"
                    />
                  </div>
                </div>

                {/* Selected Songs Count */}
                <div className="mb-4 flex items-center justify-between">
                  <p className="text-sm text-muted-foreground">
                    {selectedSongs.length} song{selectedSongs.length !== 1 ? 's' : ''} selected
                  </p>
                  {selectedSongs.length > 0 && (
                    <button
                      onClick={() => setSelectedSongs([])}
                      className="text-sm text-red-600 hover:text-red-700"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {/* Songs List */}
                <div className="space-y-2 mb-6">
                  {filteredSongs.map((song, index) => {
                    const isSelected = selectedSongs.includes(song.id);
                    return (
                      <motion.div
                        key={song.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => handleToggleSong(song.id)}
                        className={`flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all ${
                          isSelected
                            ? 'glass glass-border premium-shadow'
                            : 'bg-gray-50 hover:bg-gray-100'
                        }`}
                      >
                        {/* Selection Indicator */}
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                            isSelected ? 'bg-[#00FF66]' : 'bg-gray-200'
                          }`}
                        >
                          {isSelected && <span className="text-black text-sm">✓</span>}
                        </div>

                        {/* Song Icon */}
                        <div className="w-10 h-10 bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 rounded-lg flex items-center justify-center">
                          <Music2 className="w-5 h-5 text-[#00FF66]" />
                        </div>

                        {/* Song Info */}
                        <div className="flex-1 min-w-0">
                          <p className="truncate">{song.title}</p>
                          <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Create Button */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setStep('details')}
                    className="flex-1 h-14 rounded-full"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handleCreate}
                    className="flex-1 h-14 rounded-full bg-[#00FF66] hover:bg-[#00DD5A] text-black"
                  >
                    <Save className="w-5 h-5 mr-2" />
                    Create Playlist
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </ScrollArea>
    </div>
  );
}

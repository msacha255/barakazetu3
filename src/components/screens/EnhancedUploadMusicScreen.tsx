import { ArrowLeft, Upload, Music, Image, Info, Plus, X, Calendar, Lock, Globe, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';
import { Checkbox } from '../ui/checkbox';
import { Badge } from '../ui/badge';
import { toast } from 'sonner@2.0.3';

interface EnhancedUploadMusicScreenProps {
  onBack: () => void;
}

export function EnhancedUploadMusicScreen({ onBack }: EnhancedUploadMusicScreenProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    featuredArtist: '',
    releaseType: 'new',
    releaseDate: new Date().toISOString().split('T')[0],
    customReleaseDate: '',
    lyrics: '',
    accessType: 'public',
    scheduleDate: '',
  });

  const [audioFile, setAudioFile] = useState<{name: string; size: number} | null>(null);
  const [artwork, setArtwork] = useState<boolean>(false);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [customGenre, setCustomGenre] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const genres = [
    { value: 'gospel', label: 'Gospel', icon: '🙏' },
    { value: 'choir', label: 'Choir', icon: '🎵' },
    { value: 'qaswida', label: 'Qaswida', icon: '🕌' },
    { value: 'instrumental', label: 'Instrumental', icon: '🎹' },
    { value: 'praise', label: 'Praise & Worship', icon: '✨' },
    { value: 'hymn', label: 'Hymns', icon: '📖' },
  ];

  const moods = [
    { value: 'joyful', label: 'Joyful', icon: '😊' },
    { value: 'peaceful', label: 'Peaceful', icon: '☮️' },
    { value: 'powerful', label: 'Powerful', icon: '💪' },
    { value: 'contemplative', label: 'Contemplative', icon: '🤔' },
    { value: 'celebratory', label: 'Celebratory', icon: '🎉' },
  ];

  const handleAudioUpload = () => {
    // Simulate file upload
    const mockFile = {
      name: 'amazing-grace.mp3',
      size: 8500000, // 8.5MB
    };
    setAudioFile(mockFile);
    toast.success('Audio file selected');
  };

  const handleArtworkUpload = () => {
    setArtwork(true);
    toast.success('Artwork uploaded');
  };

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev =>
      prev.includes(genre)
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const addCustomGenre = () => {
    if (customGenre.trim() && !selectedGenres.includes(customGenre.toLowerCase())) {
      setSelectedGenres([...selectedGenres, customGenre.toLowerCase()]);
      setCustomGenre('');
      toast.success('Custom genre added');
    }
  };

  const handleSubmit = () => {
    // Validation
    if (!audioFile) {
      toast.error('Please upload an audio file');
      return;
    }
    if (!formData.title.trim()) {
      toast.error('Please enter a song title');
      return;
    }
    if (!artwork) {
      toast.error('Please upload artwork');
      return;
    }
    if (selectedGenres.length === 0) {
      toast.error('Please select at least one genre');
      return;
    }
    if (!termsAccepted) {
      toast.error('Please accept the terms and conditions');
      return;
    }

    // Simulate upload
    setIsUploading(true);
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setUploadProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsUploading(false);
          toast.success('Song uploaded successfully!');
          onBack();
        }, 500);
      }
    }, 300);
  };

  const formatFileSize = (bytes: number) => {
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-8 pb-4 border-b border-border bg-background sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-muted rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </motion.button>
          <h2>Upload Music</h2>
        </div>
        <div className="flex items-start gap-2 p-3 bg-blue-50 dark:bg-blue-950/20 rounded-xl">
          <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-900 dark:text-blue-100">
            Only Gospel, Choir, Qaswida, and Instrumental music allowed. Files must be under 50MB.
          </p>
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 py-6">
          {/* Audio File Upload */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Label className="mb-3 block">Audio File * (MP3, WAV, AAC - Max 50MB)</Label>
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleAudioUpload}
              className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-colors ${
                audioFile
                  ? 'bg-[#00FF66]/10 border-[#00FF66]'
                  : 'border-border hover:border-[#00FF66] bg-muted'
              }`}
            >
              {audioFile ? (
                <div>
                  <div className="w-16 h-16 bg-[#00FF66] rounded-full flex items-center justify-center mx-auto mb-3">
                    <Music className="w-8 h-8 text-black" />
                  </div>
                  <p className="mb-1">{audioFile.name}</p>
                  <p className="text-sm text-muted-foreground">{formatFileSize(audioFile.size)}</p>
                  <p className="text-xs text-[#00FF66] mt-2">Tap to change file</p>
                </div>
              ) : (
                <div>
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                    <Music className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <p className="mb-1">Drag and drop your audio file</p>
                  <p className="text-sm text-muted-foreground mb-3">or click to browse</p>
                  <p className="text-xs text-muted-foreground">Accepted formats: MP3, WAV, AAC</p>
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Artwork Upload */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mb-6"
          >
            <Label className="mb-3 block">Album Artwork *</Label>
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleArtworkUpload}
              className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-colors ${
                artwork
                  ? 'bg-[#00FF66]/10 border-[#00FF66]'
                  : 'border-border hover:border-[#00FF66] bg-muted'
              }`}
            >
              {artwork ? (
                <div>
                  <div className="w-12 h-12 bg-[#00FF66] rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Image className="w-6 h-6 text-black" />
                  </div>
                  <p className="text-sm mb-1">Artwork uploaded!</p>
                  <p className="text-xs text-muted-foreground">Tap to change image</p>
                </div>
              ) : (
                <div>
                  <div className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center mx-auto mb-2">
                    <Image className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm mb-1">Upload cover image</p>
                  <p className="text-xs text-muted-foreground">JPG or PNG (recommended: 1000x1000px)</p>
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Song Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-5"
          >
            {/* Song Title */}
            <div>
              <Label htmlFor="title">Song Title *</Label>
              <Input
                id="title"
                placeholder="Enter song title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="h-12 rounded-xl bg-muted border-0 mt-2"
              />
            </div>

            {/* Description */}
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Tell listeners about this song..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="min-h-24 rounded-xl bg-muted border-0 mt-2"
              />
            </div>

            {/* Featured Artist */}
            <div>
              <Label htmlFor="featuredArtist">Featured Artist (Optional)</Label>
              <Input
                id="featuredArtist"
                placeholder="e.g., Gospel Choir ft. Christina Shusho"
                value={formData.featuredArtist}
                onChange={(e) => setFormData({ ...formData, featuredArtist: e.target.value })}
                className="h-12 rounded-xl bg-muted border-0 mt-2"
              />
            </div>

            {/* Genres & Moods */}
            <div>
              <Label className="mb-3 block">Genres & Moods *</Label>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {genres.map((genre) => (
                    <motion.button
                      key={genre.value}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => toggleGenre(genre.value)}
                      className={`px-4 py-2 rounded-full text-sm transition-colors ${
                        selectedGenres.includes(genre.value)
                          ? 'bg-[#00FF66] text-black'
                          : 'bg-muted text-foreground hover:bg-muted/80'
                      }`}
                    >
                      <span className="mr-2">{genre.icon}</span>
                      {genre.label}
                    </motion.button>
                  ))}
                </div>

                {/* Moods */}
                <div>
                  <Label className="text-sm text-muted-foreground mb-2 block">Add Moods</Label>
                  <div className="flex flex-wrap gap-2">
                    {moods.map((mood) => (
                      <motion.button
                        key={mood.value}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleGenre(mood.value)}
                        className={`px-3 py-1.5 rounded-full text-xs transition-colors ${
                          selectedGenres.includes(mood.value)
                            ? 'bg-[#00FF66] text-black'
                            : 'bg-muted text-foreground hover:bg-muted/80'
                        }`}
                      >
                        <span className="mr-1">{mood.icon}</span>
                        {mood.label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Custom Genre/Mood */}
                <div className="flex gap-2">
                  <Input
                    placeholder="Add custom subgenre..."
                    value={customGenre}
                    onChange={(e) => setCustomGenre(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addCustomGenre()}
                    className="h-10 rounded-xl bg-muted border-0"
                  />
                  <Button
                    onClick={addCustomGenre}
                    variant="outline"
                    size="sm"
                    className="rounded-xl"
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                {/* Selected Tags */}
                {selectedGenres.length > 0 && (
                  <div className="flex flex-wrap gap-2 p-3 bg-muted/50 rounded-xl">
                    {selectedGenres.map((genre) => (
                      <Badge
                        key={genre}
                        className="bg-[#00FF66] text-black hover:bg-[#00DD5A] pr-1"
                      >
                        {genre}
                        <button
                          onClick={() => toggleGenre(genre)}
                          className="ml-2 hover:bg-black/10 rounded-full p-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Release Type */}
            <div>
              <Label className="mb-3 block">Release Type *</Label>
              <div className="grid grid-cols-2 gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setFormData({ ...formData, releaseType: 'new' })}
                  className={`p-4 rounded-xl border-2 transition-colors ${
                    formData.releaseType === 'new'
                      ? 'border-[#00FF66] bg-[#00FF66]/10'
                      : 'border-border bg-muted'
                  }`}
                >
                  <Clock className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-sm">New Release</p>
                  <p className="text-xs text-muted-foreground mt-1">Today's date</p>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setFormData({ ...formData, releaseType: 'existing' })}
                  className={`p-4 rounded-xl border-2 transition-colors ${
                    formData.releaseType === 'existing'
                      ? 'border-[#00FF66] bg-[#00FF66]/10'
                      : 'border-border bg-muted'
                  }`}
                >
                  <Calendar className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-sm">Existing Song</p>
                  <p className="text-xs text-muted-foreground mt-1">Custom date</p>
                </motion.button>
              </div>

              {/* Custom Release Date */}
              <AnimatePresence>
                {formData.releaseType === 'existing' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3"
                  >
                    <Label htmlFor="customReleaseDate">Original Release Date</Label>
                    <Input
                      id="customReleaseDate"
                      type="date"
                      value={formData.customReleaseDate}
                      onChange={(e) => setFormData({ ...formData, customReleaseDate: e.target.value })}
                      className="h-12 rounded-xl bg-muted border-0 mt-2"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Lyrics */}
            <div>
              <Label htmlFor="lyrics">Lyrics (Optional)</Label>
              <Textarea
                id="lyrics"
                placeholder="Enter song lyrics here..."
                value={formData.lyrics}
                onChange={(e) => setFormData({ ...formData, lyrics: e.target.value })}
                className="min-h-32 rounded-xl bg-muted border-0 mt-2 font-mono text-sm"
              />
            </div>

            {/* Access Type */}
            <div>
              <Label className="mb-3 block">Release Access</Label>
              <div className="space-y-2">
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setFormData({ ...formData, accessType: 'public' })}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-colors ${
                    formData.accessType === 'public'
                      ? 'border-[#00FF66] bg-[#00FF66]/10'
                      : 'border-border bg-muted'
                  }`}
                >
                  <Globe className="w-5 h-5" />
                  <div className="flex-1 text-left">
                    <p>Public</p>
                    <p className="text-xs text-muted-foreground">Everyone can listen</p>
                  </div>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setFormData({ ...formData, accessType: 'private' })}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-colors ${
                    formData.accessType === 'private'
                      ? 'border-[#00FF66] bg-[#00FF66]/10'
                      : 'border-border bg-muted'
                  }`}
                >
                  <Lock className="w-5 h-5" />
                  <div className="flex-1 text-left">
                    <p>Private</p>
                    <p className="text-xs text-muted-foreground">Only you can access</p>
                  </div>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setFormData({ ...formData, accessType: 'scheduled' })}
                  className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-colors ${
                    formData.accessType === 'scheduled'
                      ? 'border-[#00FF66] bg-[#00FF66]/10'
                      : 'border-border bg-muted'
                  }`}
                >
                  <Calendar className="w-5 h-5" />
                  <div className="flex-1 text-left">
                    <p>Scheduled</p>
                    <p className="text-xs text-muted-foreground">Release at specific time</p>
                  </div>
                </motion.button>
              </div>

              {/* Schedule Date */}
              <AnimatePresence>
                {formData.accessType === 'scheduled' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3"
                  >
                    <Label htmlFor="scheduleDate">Schedule Date & Time</Label>
                    <Input
                      id="scheduleDate"
                      type="datetime-local"
                      value={formData.scheduleDate}
                      onChange={(e) => setFormData({ ...formData, scheduleDate: e.target.value })}
                      className="h-12 rounded-xl bg-muted border-0 mt-2"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Terms & Conditions */}
            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 bg-muted/50 rounded-xl">
                <Checkbox
                  id="terms"
                  checked={termsAccepted}
                  onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
                  className="mt-1"
                />
                <label htmlFor="terms" className="text-sm cursor-pointer">
                  I agree to the <button className="text-[#00FF66] hover:underline">Terms & Conditions</button> and <button className="text-[#00FF66] hover:underline">Content Policy</button>. I confirm that I own the rights to this music or have permission to upload it.
                </label>
              </div>
            </div>
          </motion.div>

          {/* Upload Progress */}
          <AnimatePresence>
            {isUploading && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="mt-6 p-4 glass glass-border rounded-2xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm">Uploading...</p>
                  <p className="text-sm">{uploadProgress}%</p>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-[#00FF66]"
                    initial={{ width: 0 }}
                    animate={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <Button
              onClick={handleSubmit}
              disabled={isUploading}
              className="w-full h-14 rounded-full bg-[#00FF66] hover:bg-[#00DD5A] text-black disabled:opacity-50"
            >
              <Upload className="w-5 h-5 mr-2" />
              {isUploading ? 'Uploading...' : 'Upload Song'}
            </Button>
          </motion.div>
        </div>
      </ScrollArea>
    </div>
  );
}

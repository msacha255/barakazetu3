import { ArrowLeft, Upload, Music, Image, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { ScrollArea } from '../ui/scroll-area';

interface UploadMusicScreenProps {
  onBack: () => void;
}

export function UploadMusicScreen({ onBack }: UploadMusicScreenProps) {
  const [formData, setFormData] = useState({
    title: '',
    artist: '',
    album: '',
    genre: '',
    description: '',
  });

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-8 pb-4 border-b border-border">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h2>Upload Music</h2>
        </div>
        <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-xl">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-900">
            Share your faith-based music with the community. Only Gospel, Choir, and Qaswida music allowed.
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
            <Label className="mb-3 block">Audio File *</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-[#00FF66] transition-colors cursor-pointer">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Music className="w-8 h-8 text-gray-500" />
              </div>
              <p className="mb-1">Drag and drop your audio file</p>
              <p className="text-sm text-muted-foreground mb-3">or click to browse</p>
              <p className="text-xs text-muted-foreground">MP3, WAV, or AAC (max. 50MB)</p>
            </div>
          </motion.div>

          {/* Album Art Upload */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-6"
          >
            <Label className="mb-3 block">Album Art</Label>
            <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-[#00FF66] transition-colors cursor-pointer">
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Image className="w-6 h-6 text-gray-500" />
              </div>
              <p className="text-sm mb-1">Upload cover image</p>
              <p className="text-xs text-muted-foreground">JPG or PNG (recommended: 1000x1000)</p>
            </div>
          </motion.div>

          {/* Song Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-5"
          >
            <div>
              <Label htmlFor="title">Song Title *</Label>
              <Input
                id="title"
                placeholder="Enter song title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="h-12 rounded-xl bg-gray-50 border-0 mt-2"
              />
            </div>

            <div>
              <Label htmlFor="artist">Artist Name *</Label>
              <Input
                id="artist"
                placeholder="Enter artist or choir name"
                value={formData.artist}
                onChange={(e) => setFormData({ ...formData, artist: e.target.value })}
                className="h-12 rounded-xl bg-gray-50 border-0 mt-2"
              />
            </div>

            <div>
              <Label htmlFor="album">Album Name</Label>
              <Input
                id="album"
                placeholder="Enter album name (optional)"
                value={formData.album}
                onChange={(e) => setFormData({ ...formData, album: e.target.value })}
                className="h-12 rounded-xl bg-gray-50 border-0 mt-2"
              />
            </div>

            <div>
              <Label htmlFor="genre">Genre *</Label>
              <Select value={formData.genre} onValueChange={(value) => setFormData({ ...formData, genre: value })}>
                <SelectTrigger className="h-12 rounded-xl bg-gray-50 border-0 mt-2">
                  <SelectValue placeholder="Select genre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gospel">Gospel</SelectItem>
                  <SelectItem value="choir">Choir</SelectItem>
                  <SelectItem value="qaswida">Qaswida</SelectItem>
                  <SelectItem value="praise">Praise & Worship</SelectItem>
                  <SelectItem value="hymn">Hymn</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Tell us about this song (optional)"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="min-h-24 rounded-xl bg-gray-50 border-0 mt-2"
              />
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8"
          >
            <Button className="w-full h-14 rounded-full bg-[#00FF66] hover:bg-[#00DD5A] text-black">
              <Upload className="w-5 h-5 mr-2" />
              Upload Song
            </Button>
          </motion.div>
        </div>
      </ScrollArea>
    </div>
  );
}

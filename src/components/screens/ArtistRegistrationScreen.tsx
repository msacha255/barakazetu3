import { ArrowLeft, Camera, Music, Globe, Instagram, Facebook, Youtube, Twitter, Save, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface ArtistRegistrationScreenProps {
  onBack: () => void;
}

export function ArtistRegistrationScreen({ onBack }: ArtistRegistrationScreenProps) {
  const [formData, setFormData] = useState({
    artistName: '',
    bio: '',
    website: '',
    instagram: '',
    facebook: '',
    twitter: '',
    youtube: '',
  });

  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [coverPicture, setCoverPicture] = useState<string | null>(null);

  const handleSubmit = () => {
    if (!formData.artistName.trim()) {
      toast.error('Please enter your artistic name');
      return;
    }
    if (!formData.bio.trim()) {
      toast.error('Please write a short bio');
      return;
    }
    if (!profilePicture) {
      toast.error('Please upload a profile picture');
      return;
    }
    
    toast.success('Artist profile created successfully!');
    // Save to state/database
    onBack();
  };

  const handleProfilePictureUpload = () => {
    // Simulate file upload
    toast.success('Profile picture uploaded');
    setProfilePicture('uploaded');
  };

  const handleCoverPictureUpload = () => {
    // Simulate file upload
    toast.success('Cover picture uploaded');
    setCoverPicture('uploaded');
  };

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 glass glass-border bg-background/80 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="p-2 hover:bg-muted rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <div>
              <h2>Artist Registration</h2>
              <p className="text-sm text-muted-foreground">
                Join as an artist
              </p>
            </div>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 py-6">
          {/* Cover Picture */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Label className="mb-3 block">Cover Picture</Label>
            <motion.div
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={handleCoverPictureUpload}
              className={`w-full h-48 rounded-2xl flex flex-col items-center justify-center cursor-pointer border-2 border-dashed transition-colors ${
                coverPicture
                  ? 'bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 border-[#00FF66]'
                  : 'bg-muted border-border hover:border-[#00FF66]'
              }`}
            >
              {coverPicture ? (
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#00FF66] rounded-full flex items-center justify-center mx-auto mb-3">
                    <Camera className="w-8 h-8 text-black" />
                  </div>
                  <p className="text-sm">Cover uploaded! Tap to change</p>
                </div>
              ) : (
                <div className="text-center">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="mb-1">Upload cover picture</p>
                  <p className="text-sm text-muted-foreground">Recommended: 1920x1080px</p>
                </div>
              )}
            </motion.div>
          </motion.div>

          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex flex-col items-center mb-6"
          >
            <Label className="mb-3 block w-full">Profile Picture *</Label>
            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleProfilePictureUpload}
                className={`w-32 h-32 rounded-full flex items-center justify-center cursor-pointer border-4 transition-colors ${
                  profilePicture
                    ? 'bg-gradient-to-br from-[#00FF66] to-[#00CC52] border-[#00FF66]'
                    : 'bg-muted border-border hover:border-[#00FF66]'
                }`}
              >
                {profilePicture ? (
                  <Music className="w-12 h-12 text-black" />
                ) : (
                  <Camera className="w-12 h-12 text-muted-foreground" />
                )}
              </motion.div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleProfilePictureUpload}
                className="absolute bottom-0 right-0 p-3 bg-[#00FF66] rounded-full shadow-lg"
              >
                <Camera className="w-5 h-5 text-black" />
              </motion.button>
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {profilePicture ? 'Tap to change photo' : 'Tap to upload photo'}
            </p>
          </motion.div>

          {/* Form Fields */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-5"
          >
            {/* Artistic Name */}
            <div>
              <Label htmlFor="artistName" className="flex items-center gap-2 mb-2">
                <Music className="w-4 h-4" />
                Artistic Name *
              </Label>
              <Input
                id="artistName"
                placeholder="e.g., Gospel Voice"
                value={formData.artistName}
                onChange={(e) => setFormData({ ...formData, artistName: e.target.value })}
                className="h-12 rounded-xl bg-muted border-0"
              />
            </div>

            {/* Bio */}
            <div>
              <Label htmlFor="bio">Artist Bio *</Label>
              <Textarea
                id="bio"
                placeholder="Tell your audience about yourself, your music journey, and your faith..."
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="min-h-32 rounded-xl bg-muted border-0 mt-2"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {formData.bio.length}/500 characters
              </p>
            </div>

            {/* Website */}
            <div>
              <Label htmlFor="website" className="flex items-center gap-2 mb-2">
                <Globe className="w-4 h-4" />
                Website
              </Label>
              <Input
                id="website"
                type="url"
                placeholder="https://yourwebsite.com"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="h-12 rounded-xl bg-muted border-0"
              />
            </div>

            {/* Social Handles */}
            <div className="space-y-3">
              <Label>Social Media Handles</Label>
              
              {/* Instagram */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Instagram className="w-5 h-5 text-white" />
                </div>
                <Input
                  placeholder="@username"
                  value={formData.instagram}
                  onChange={(e) => setFormData({ ...formData, instagram: e.target.value })}
                  className="flex-1 h-12 rounded-xl bg-muted border-0"
                />
              </div>

              {/* Facebook */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Facebook className="w-5 h-5 text-white" />
                </div>
                <Input
                  placeholder="facebook.com/yourpage"
                  value={formData.facebook}
                  onChange={(e) => setFormData({ ...formData, facebook: e.target.value })}
                  className="flex-1 h-12 rounded-xl bg-muted border-0"
                />
              </div>

              {/* Twitter */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-400 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Twitter className="w-5 h-5 text-white" />
                </div>
                <Input
                  placeholder="@username"
                  value={formData.twitter}
                  onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                  className="flex-1 h-12 rounded-xl bg-muted border-0"
                />
              </div>

              {/* YouTube */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Youtube className="w-5 h-5 text-white" />
                </div>
                <Input
                  placeholder="youtube.com/@yourchannel"
                  value={formData.youtube}
                  onChange={(e) => setFormData({ ...formData, youtube: e.target.value })}
                  className="flex-1 h-12 rounded-xl bg-muted border-0"
                />
              </div>
            </div>

            {/* Terms Notice */}
            <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-xl">
              <p className="text-sm text-blue-900 dark:text-blue-100">
                ℹ️ By registering as an artist, you agree to our <button className="underline font-medium">Artist Terms & Conditions</button> and <button className="underline font-medium">Content Policy</button>.
              </p>
            </div>
          </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8"
          >
            <Button
              onClick={handleSubmit}
              className="w-full h-14 rounded-full bg-[#00FF66] hover:bg-[#00DD5A] text-black"
            >
              <Save className="w-5 h-5 mr-2" />
              Create Artist Profile
            </Button>
          </motion.div>
        </div>
      </ScrollArea>
    </div>
  );
}

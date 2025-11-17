import { ArrowLeft, Camera, User, Mail, Phone, MapPin, Calendar, Save } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Button } from '../ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface EditProfileScreenProps {
  onBack: () => void;
}

export function EditProfileScreen({ onBack }: EditProfileScreenProps) {
  const [formData, setFormData] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+254 700 000 000',
    location: 'Nairobi, Kenya',
    bio: 'Lover of Gospel music and worship songs. Spreading God\'s word through music.',
    denomination: 'christian',
    birthDate: '1990-01-15',
    favoriteGenre: 'gospel',
  });

  const handleSave = () => {
    toast.success('Profile updated successfully!');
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
            <h2>Edit Profile</h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            className="px-4 py-2 bg-[#00FF66] hover:bg-[#00DD5A] rounded-full text-black transition-colors"
          >
            <Save className="w-4 h-4" />
          </motion.button>
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 py-6">
          {/* Profile Picture */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center mb-8"
          >
            <div className="relative">
              <div className="w-24 h-24 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-full flex items-center justify-center text-3xl mb-4">
                👤
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute bottom-4 right-0 p-2 bg-white rounded-full shadow-lg border-2 border-gray-100"
              >
                <Camera className="w-4 h-4" />
              </motion.button>
            </div>
            <p className="text-sm text-muted-foreground">Tap to change photo</p>
          </motion.div>

          {/* Form Fields */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-5"
          >
            {/* Name */}
            <div>
              <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4" />
                Full Name
              </Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="h-12 rounded-xl bg-gray-50 border-0"
              />
            </div>

            {/* Email */}
            <div>
              <Label htmlFor="email" className="flex items-center gap-2 mb-2">
                <Mail className="w-4 h-4" />
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="h-12 rounded-xl bg-gray-50 border-0"
              />
            </div>

            {/* Phone */}
            <div>
              <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4" />
                Phone Number
              </Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="h-12 rounded-xl bg-gray-50 border-0"
              />
            </div>

            {/* Location */}
            <div>
              <Label htmlFor="location" className="flex items-center gap-2 mb-2">
                <MapPin className="w-4 h-4" />
                Location
              </Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="h-12 rounded-xl bg-gray-50 border-0"
              />
            </div>

            {/* Birth Date */}
            <div>
              <Label htmlFor="birthDate" className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4" />
                Date of Birth
              </Label>
              <Input
                id="birthDate"
                type="date"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                className="h-12 rounded-xl bg-gray-50 border-0"
              />
            </div>

            {/* Denomination */}
            <div>
              <Label htmlFor="denomination" className="mb-2 block">
                Faith Denomination
              </Label>
              <Select
                value={formData.denomination}
                onValueChange={(value) => setFormData({ ...formData, denomination: value })}
              >
                <SelectTrigger className="h-12 rounded-xl bg-gray-50 border-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="christian">Christian</SelectItem>
                  <SelectItem value="catholic">Catholic</SelectItem>
                  <SelectItem value="protestant">Protestant</SelectItem>
                  <SelectItem value="pentecostal">Pentecostal</SelectItem>
                  <SelectItem value="muslim">Muslim</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Favorite Genre */}
            <div>
              <Label htmlFor="favoriteGenre" className="mb-2 block">
                Favorite Genre
              </Label>
              <Select
                value={formData.favoriteGenre}
                onValueChange={(value) => setFormData({ ...formData, favoriteGenre: value })}
              >
                <SelectTrigger className="h-12 rounded-xl bg-gray-50 border-0">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gospel">Gospel</SelectItem>
                  <SelectItem value="choir">Choir</SelectItem>
                  <SelectItem value="qaswida">Qaswida</SelectItem>
                  <SelectItem value="praise">Praise & Worship</SelectItem>
                  <SelectItem value="hymn">Hymns</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Bio */}
            <div>
              <Label htmlFor="bio" className="mb-2 block">
                Bio
              </Label>
              <Textarea
                id="bio"
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                className="min-h-24 rounded-xl bg-gray-50 border-0"
                placeholder="Tell us about yourself..."
              />
            </div>
          </motion.div>

          {/* Save Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8"
          >
            <Button
              onClick={handleSave}
              className="w-full h-14 rounded-full bg-[#00FF66] hover:bg-[#00DD5A] text-black"
            >
              Save Changes
            </Button>
          </motion.div>
        </div>
      </ScrollArea>
    </div>
  );
}

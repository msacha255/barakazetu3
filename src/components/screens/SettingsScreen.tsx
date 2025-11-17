import { ArrowLeft, Volume2, Download, Moon, Bell, Shield, Database, Languages, Info, Wifi, Clock, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Switch } from '../ui/switch';
import { Slider } from '../ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import { useTheme } from '../ThemeProvider';

interface SettingsScreenProps {
  onBack: () => void;
}

export function SettingsScreen({ onBack }: SettingsScreenProps) {
  const { theme, toggleTheme } = useTheme();
  const [autoDownload, setAutoDownload] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [offlineMode, setOfflineMode] = useState(false);
  const [prayerReminders, setPrayerReminders] = useState(true);
  const [showLyrics, setShowLyrics] = useState(true);
  const [audioQuality, setAudioQuality] = useState('high');
  const [downloadQuality, setDownloadQuality] = useState('high');
  const [language, setLanguage] = useState('english');
  const [sleepTimer, setSleepTimer] = useState('off');

  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  const settingsSections = [
    {
      title: 'Audio',
      icon: Volume2,
      settings: [
        {
          id: 'audio-quality',
          label: 'Streaming Quality',
          type: 'select',
          value: audioQuality,
          onChange: setAudioQuality,
          options: [
            { value: 'low', label: 'Low (64kbps)' },
            { value: 'medium', label: 'Medium (128kbps)' },
            { value: 'high', label: 'High (320kbps)' },
          ],
        },
        {
          id: 'sleep-timer',
          label: 'Sleep Timer',
          type: 'select',
          value: sleepTimer,
          onChange: setSleepTimer,
          options: [
            { value: 'off', label: 'Off' },
            { value: '15', label: '15 minutes' },
            { value: '30', label: '30 minutes' },
            { value: '60', label: '1 hour' },
          ],
        },
      ],
    },
    {
      title: 'Downloads',
      icon: Download,
      settings: [
        {
          id: 'auto-download',
          label: 'Auto Download Likes',
          description: 'Automatically download liked songs',
          type: 'toggle',
          value: autoDownload,
          onChange: setAutoDownload,
        },
        {
          id: 'download-quality',
          label: 'Download Quality',
          type: 'select',
          value: downloadQuality,
          onChange: setDownloadQuality,
          options: [
            { value: 'medium', label: 'Medium (saves space)' },
            { value: 'high', label: 'High (best quality)' },
          ],
        },
        {
          id: 'wifi-only',
          label: 'Download via WiFi only',
          description: 'Save mobile data',
          type: 'toggle',
          value: offlineMode,
          onChange: setOfflineMode,
        },
      ],
    },
    {
      title: 'Notifications',
      icon: Bell,
      settings: [
        {
          id: 'notifications',
          label: 'Push Notifications',
          description: 'Get updates about new releases',
          type: 'toggle',
          value: notifications,
          onChange: setNotifications,
        },
        {
          id: 'prayer-reminders',
          label: 'Prayer Time Reminders',
          description: 'Daily prayer notifications',
          type: 'toggle',
          value: prayerReminders,
          onChange: setPrayerReminders,
        },
      ],
    },
    {
      title: 'Display',
      icon: Moon,
      settings: [
        {
          id: 'dark-mode',
          label: 'Dark Mode',
          description: 'Switch between light and dark theme',
          type: 'toggle',
          value: theme === 'dark',
          onChange: toggleTheme,
          disabled: false,
        },
        {
          id: 'show-lyrics',
          label: 'Show Lyrics',
          description: 'Display lyrics when available',
          type: 'toggle',
          value: showLyrics,
          onChange: setShowLyrics,
        },
        {
          id: 'language',
          label: 'Language',
          type: 'select',
          value: language,
          onChange: setLanguage,
          options: [
            { value: 'english', label: 'English' },
            { value: 'swahili', label: 'Kiswahili' },
            { value: 'arabic', label: 'العربية' },
          ],
        },
      ],
    },
  ];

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
            <h2>Settings</h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSave}
            className="px-4 py-2 bg-[#00FF66] hover:bg-[#00DD5A] rounded-full text-black transition-colors"
          >
            Save
          </motion.button>
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 py-4 space-y-6">
          {settingsSections.map((section, sectionIndex) => {
            const SectionIcon = section.icon;
            return (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: sectionIndex * 0.1 }}
                className="glass glass-border rounded-2xl p-4 premium-shadow"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-lg flex items-center justify-center">
                    <SectionIcon className="w-4 h-4 text-black" />
                  </div>
                  <h3 className="text-sm">{section.title}</h3>
                </div>

                <div className="space-y-4">
                  {section.settings.map((setting, index) => (
                    <div key={setting.id} className="flex items-center justify-between gap-4">
                      <div className="flex-1">
                        <p className="text-sm">{setting.label}</p>
                        {setting.description && (
                          <p className="text-xs text-muted-foreground">
                            {setting.description}
                          </p>
                        )}
                      </div>

                      {setting.type === 'toggle' && (
                        <Switch
                          checked={setting.value as boolean}
                          onCheckedChange={setting.onChange}
                          disabled={setting.disabled}
                        />
                      )}

                      {setting.type === 'select' && (
                        <Select
                          value={setting.value as string}
                          onValueChange={setting.onChange}
                        >
                          <SelectTrigger className="w-40">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {setting.options?.map((option) => (
                              <SelectItem key={option.value} value={option.value}>
                                {option.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}

          {/* Storage Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass glass-border rounded-2xl p-4 premium-shadow"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <Database className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-sm">Storage</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Downloaded Music</p>
                <p className="text-sm">2.3 GB</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">Cache</p>
                <p className="text-sm">450 MB</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => toast.success('Cache cleared!')}
                className="w-full p-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl transition-colors text-sm"
              >
                Clear Cache
              </motion.button>
            </div>
          </motion.div>

          {/* App Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass glass-border rounded-2xl p-4 premium-shadow"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Info className="w-4 h-4 text-white" />
              </div>
              <h3 className="text-sm">About</h3>
            </div>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-between">
                <p>Version</p>
                <p>1.0.0</p>
              </div>
              <div className="flex items-center justify-between">
                <p>Build</p>
                <p>2024.11.05</p>
              </div>
            </div>
          </motion.div>
        </div>
      </ScrollArea>
    </div>
  );
}
import { ArrowLeft, Download, Play, Trash2, FolderOpen, Music2, HardDrive } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface DownloadsScreenProps {
  onBack: () => void;
  onNavigate: (screen: string, data?: any) => void;
}

export function DownloadsScreen({ onBack, onNavigate }: DownloadsScreenProps) {
  const [filter, setFilter] = useState<'all' | 'songs' | 'albums'>('all');

  const downloads = [
    { id: 1, type: 'song', title: 'Amazing Grace', artist: 'Choir of Hope', size: '8.5 MB', downloadedAt: '2 days ago', progress: 100 },
    { id: 2, type: 'song', title: 'Mungu Ni Mwema', artist: 'Christina Shusho', size: '7.2 MB', downloadedAt: '3 days ago', progress: 100 },
    { id: 3, type: 'album', title: 'Hymns of Faith', artist: 'Various Artists', songs: 12, size: '95 MB', downloadedAt: '1 week ago', progress: 100 },
    { id: 4, type: 'song', title: 'Badr Qaswida', artist: 'Sheikh Ahmad', size: '9.8 MB', downloadedAt: '1 week ago', progress: 100 },
    { id: 5, type: 'song', title: 'Holy Spirit', artist: 'Gospel Singers', size: '7.8 MB', downloadedAt: '2 weeks ago', progress: 100 },
    { id: 6, type: 'song', title: 'Way Maker', artist: 'Gospel United', size: '8.1 MB', downloadedAt: '2 weeks ago', progress: 65, downloading: true },
  ];

  const storageInfo = {
    used: 245,
    total: 512,
    percentage: 48,
  };

  const handleDelete = (id: number) => {
    toast.success('Download removed');
  };

  const handleDeleteAll = () => {
    toast.success('All downloads cleared');
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 glass glass-border bg-white/80 sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </motion.button>
            <div>
              <h2 className="flex items-center gap-2">
                <Download className="w-6 h-6" />
                Downloads
              </h2>
              <p className="text-sm text-muted-foreground">
                {downloads.length} items
              </p>
            </div>
          </div>
          {downloads.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDeleteAll}
              className="text-sm text-red-600 hover:text-red-700"
            >
              Clear all
            </motion.button>
          )}
        </div>

        {/* Storage Info */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass glass-border rounded-2xl p-4 mb-4 premium-shadow"
        >
          <div className="flex items-center gap-2 mb-3">
            <HardDrive className="w-5 h-5 text-[#00FF66]" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm">Storage Used</span>
                <span className="text-sm">{storageInfo.used} MB / {storageInfo.total} MB</span>
              </div>
              <Progress value={storageInfo.percentage} className="h-2" />
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <div className="flex gap-2">
          {[
            { value: 'all', label: 'All' },
            { value: 'songs', label: 'Songs' },
            { value: 'albums', label: 'Albums' },
          ].map((option) => (
            <motion.button
              key={option.value}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(option.value as any)}
              className={`px-4 py-2 rounded-full text-sm transition-colors ${
                filter === option.value
                  ? 'bg-[#00FF66] text-black'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {option.label}
            </motion.button>
          ))}
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 py-4">
          {downloads.length > 0 ? (
            <div className="space-y-3">
              {downloads.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.01 }}
                  onClick={() => !item.downloading && onNavigate('player', item)}
                  className={`flex items-center gap-3 p-3 glass glass-border rounded-2xl premium-shadow transition-all ${
                    item.downloading ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  {/* Icon */}
                  <div className="w-14 h-14 bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    {item.type === 'album' ? (
                      <FolderOpen className="w-7 h-7 text-[#00FF66]" />
                    ) : (
                      <Music2 className="w-7 h-7 text-[#00FF66]" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="truncate mb-1">{item.title}</p>
                    <p className="text-sm text-muted-foreground truncate mb-1">{item.artist}</p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs text-muted-foreground">{item.size}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{item.downloadedAt}</span>
                      {item.type === 'album' && (
                        <>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">{item.songs} songs</span>
                        </>
                      )}
                    </div>
                    {item.downloading && (
                      <div className="mt-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-[#00FF66]">Downloading...</span>
                          <span className="text-xs text-muted-foreground">{item.progress}%</span>
                        </div>
                        <Progress value={item.progress} className="h-1" />
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1">
                    {item.downloading ? (
                      <Badge className="bg-[#00FF66]/10 text-[#00FF66] border-[#00FF66]/20">
                        {item.progress}%
                      </Badge>
                    ) : (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            onNavigate('player', item);
                          }}
                          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                          <Play className="w-4 h-4 text-muted-foreground" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(item.id);
                          }}
                          className="p-2 hover:bg-red-50 rounded-full transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </motion.button>
                      </>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-12"
            >
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <Download className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="mb-2">No downloads yet</h3>
              <p className="text-sm text-muted-foreground text-center mb-6">
                Download songs to listen offline
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate('search')}
                className="px-6 py-3 bg-[#00FF66] hover:bg-[#00DD5A] rounded-full text-black transition-colors"
              >
                Browse Music
              </motion.button>
            </motion.div>
          )}

          {/* Info Card */}
          {downloads.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-6 p-4 bg-blue-50 rounded-2xl"
            >
              <p className="text-sm text-blue-900">
                💡 <strong>Tip:</strong> Downloaded songs are available offline and won't use your data when playing.
              </p>
            </motion.div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}

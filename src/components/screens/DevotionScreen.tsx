import { ArrowLeft, BookOpen, Share2, Heart, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';

interface DevotionScreenProps {
  onBack: () => void;
}

export function DevotionScreen({ onBack }: DevotionScreenProps) {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="bg-gradient-to-b from-[#00FF66] to-[#00CC52] px-6 pt-8 pb-12">
        <button
          onClick={onBack}
          className="p-2 -ml-2 mb-6 hover:bg-black/10 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-black" />
        </button>
        
        <div className="flex items-center gap-3 mb-4">
          <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <BookOpen className="w-7 h-7 text-black" />
          </div>
          <div>
            <p className="text-black/70 text-sm">Sunday, October 12, 2025</p>
            <h2 className="text-black">Daily Scripture</h2>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 -mt-8 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-t-3xl shadow-xl px-6 py-8"
        >
          {/* Verse Reference */}
          <div className="text-center mb-6">
            <h3 className="mb-2">Psalm 23:1-3</h3>
            <p className="text-sm text-muted-foreground">New International Version</p>
          </div>

          {/* Scripture Text */}
          <div className="bg-gray-50 rounded-2xl p-6 mb-6">
            <p className="leading-relaxed mb-4">
              <span className="text-[#00FF66] text-xl mr-2">¹</span>
              The Lord is my shepherd, I lack nothing.
            </p>
            <p className="leading-relaxed mb-4">
              <span className="text-[#00FF66] text-xl mr-2">²</span>
              He makes me lie down in green pastures, he leads me beside quiet waters,
            </p>
            <p className="leading-relaxed">
              <span className="text-[#00FF66] text-xl mr-2">³</span>
              he refreshes my soul. He guides me along the right paths for his name's sake.
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 mb-8">
            <button className="flex-1 flex items-center justify-center gap-2 h-12 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
              <Volume2 className="w-5 h-5" />
              <span>Listen</span>
            </button>
            <button className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
              <Heart className="w-5 h-5" />
            </button>
            <button className="p-3 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors">
              <Share2 className="w-5 h-5" />
            </button>
          </div>

          {/* Reflection */}
          <div>
            <h3 className="mb-3">Today's Reflection</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In times of uncertainty and trouble, we can find comfort knowing that God is our shepherd. Just as a shepherd cares for his flock, providing for their needs and protecting them from harm, so does God watch over us.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Today, take a moment to reflect on how God has been your shepherd. Where has He led you? How has He provided for you? Trust that He continues to guide you along the right paths.
            </p>
          </div>

          {/* Prayer */}
          <div className="bg-gradient-to-br from-[#00FF66]/10 to-[#00CC52]/10 rounded-2xl p-6">
            <h3 className="mb-3">Prayer</h3>
            <p className="text-muted-foreground leading-relaxed italic">
              "Lord, thank You for being my shepherd. Help me to trust in Your guidance and provision today. Lead me beside still waters and refresh my soul. In Jesus' name, Amen."
            </p>
          </div>

          {/* Related Songs */}
          <div className="mt-8">
            <h3 className="mb-4">Related Worship Songs</h3>
            <div className="space-y-2">
              {[
                'The Lord is My Shepherd - Choir of Hope',
                'Psalm 23 - Gospel Voices',
                'Goodness of God - Faith Worship',
              ].map((song, index) => (
                <div
                  key={song}
                  className="flex items-center gap-3 p-3 bg-gray-50 hover:bg-gray-100 rounded-xl cursor-pointer transition-colors"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-[#00FF66]/20 to-[#00CC52]/20 rounded-lg flex items-center justify-center">
                    🎵
                  </div>
                  <p className="flex-1 text-sm">{song}</p>
                  <Volume2 className="w-4 h-4 text-muted-foreground" />
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </ScrollArea>
    </div>
  );
}

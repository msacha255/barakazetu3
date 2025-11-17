import { ArrowLeft, Shield, Lock, Eye, Database, Users, Bell } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';

interface PrivacyPolicyScreenProps {
  onBack: () => void;
}

export function PrivacyPolicyScreen({ onBack }: PrivacyPolicyScreenProps) {
  const sections = [
    {
      icon: Shield,
      title: 'Data Protection',
      content: 'BarakaZetu is committed to protecting your privacy. We use industry-standard encryption to secure your personal information and religious content preferences.',
    },
    {
      icon: Database,
      title: 'Information We Collect',
      content: 'We collect your email address, listening history, playlists, and device information to provide personalized religious music recommendations. We never sell your data to third parties.',
    },
    {
      icon: Eye,
      title: 'How We Use Your Data',
      content: 'Your data is used solely to improve your experience with faith-based content, suggest relevant religious music, and notify you about new releases from your favorite artists and choirs.',
    },
    {
      icon: Lock,
      title: 'Your Privacy Controls',
      content: 'You have full control over your data. You can request to download, modify, or delete your personal information at any time through your account settings.',
    },
    {
      icon: Users,
      title: 'Community Guidelines',
      content: 'BarakaZetu maintains a respectful religious community. We moderate content to ensure all music and interactions align with faith-based values and respect all denominations.',
    },
    {
      icon: Bell,
      title: 'Communication',
      content: 'We may send you notifications about new Gospel songs, Qaswida releases, and prayer times. You can manage these preferences in your notification settings.',
    },
  ];

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 pt-6 pb-4 glass glass-border bg-white/80 sticky top-0 z-10">
        <div className="flex items-center gap-3 mb-2">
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
              <Shield className="w-6 h-6" />
              Privacy Policy
            </h2>
            <p className="text-sm text-muted-foreground">
              Last updated: November 5, 2025
            </p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 py-4">
          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass glass-border rounded-2xl p-5 mb-6 premium-shadow"
          >
            <h3 className="mb-3">Welcome to BarakaZetu</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              BarakaZetu ("God's Blessings") is a faith-based music streaming platform dedicated to serving Christian and Muslim communities with pure religious content. Your privacy and spiritual journey are sacred to us.
            </p>
          </motion.div>

          {/* Sections */}
          <div className="space-y-4">
            {sections.map((section, index) => {
              const Icon = section.icon;
              return (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="glass glass-border rounded-2xl p-5 premium-shadow"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-xl flex items-center justify-center">
                      <Icon className="w-5 h-5 text-black" />
                    </div>
                    <h3 className="text-sm">{section.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {section.content}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Additional Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 glass glass-border rounded-2xl p-5 premium-shadow"
          >
            <h3 className="mb-3">Third-Party Services</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              We may use third-party services for analytics and streaming optimization. These services are carefully selected to align with our commitment to privacy and religious values.
            </p>

            <h3 className="mb-3">Children's Privacy</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              BarakaZetu is suitable for all ages. We do not knowingly collect personal information from children under 13 without parental consent. Family accounts are monitored to ensure age-appropriate content.
            </p>

            <h3 className="mb-3">Changes to This Policy</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              We may update this Privacy Policy periodically to reflect changes in our practices or legal requirements. You will be notified of significant changes through the app.
            </p>

            <h3 className="mb-3">Contact Us</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If you have questions about this Privacy Policy or how we handle your data, please contact us at privacy@barakazetu.com or through the Help & Support section.
            </p>
          </motion.div>

          {/* Agreement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-6 p-5 bg-gradient-to-br from-[#00FF66]/10 to-[#00CC52]/10 rounded-2xl border-2 border-[#00FF66]/20"
          >
            <p className="text-sm text-muted-foreground leading-relaxed">
              By using BarakaZetu, you acknowledge that you have read and understood this Privacy Policy and agree to its terms. May your spiritual journey be blessed. 🙏
            </p>
          </motion.div>
        </div>
      </ScrollArea>
    </div>
  );
}

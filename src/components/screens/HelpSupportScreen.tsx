import { ArrowLeft, Mail, MessageCircle, Phone, Book, Video, HelpCircle, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ScrollArea } from '../ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { toast } from 'sonner@2.0.3';

interface HelpSupportScreenProps {
  onBack: () => void;
}

export function HelpSupportScreen({ onBack }: HelpSupportScreenProps) {
  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Support',
      description: 'support@barakazetu.com',
      color: 'from-blue-500 to-blue-600',
      action: () => toast.success('Opening email client...'),
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our support team',
      color: 'from-green-500 to-green-600',
      action: () => toast.success('Starting chat...'),
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: '+254 700 000 000',
      color: 'from-purple-500 to-purple-600',
      action: () => toast.success('Opening dialer...'),
    },
  ];

  const quickLinks = [
    {
      icon: Book,
      title: 'User Guide',
      description: 'Learn how to use BarakaZetu',
      action: () => toast.info('Opening user guide...'),
    },
    {
      icon: Video,
      title: 'Video Tutorials',
      description: 'Watch helpful video guides',
      action: () => toast.info('Opening video tutorials...'),
    },
    {
      icon: HelpCircle,
      title: 'Report a Problem',
      description: 'Let us know if something\'s wrong',
      action: () => toast.success('Opening report form...'),
    },
  ];

  const faqs = [
    {
      question: 'How do I download songs for offline listening?',
      answer: 'Tap the download icon next to any song. Downloaded songs will be available in your Library under the Downloads section, and you can listen to them without an internet connection.',
    },
    {
      question: 'How do I upload my own religious music?',
      answer: 'Go to your Profile, tap "Upload Music", and fill in the song details. Only Gospel, Choir, and Qaswida music are accepted. Your music will be reviewed before going live on the platform.',
    },
    {
      question: 'Can I create and share playlists?',
      answer: 'Yes! Go to Library, tap the + button, and create a new playlist. You can add songs, customize the cover, and share it with the community.',
    },
    {
      question: 'How do I listen to live radio stations?',
      answer: 'Go to the Radio tab and select any live station like Radio Maria, Radio Imani, or Upendo FM. Tap the play button to start streaming.',
    },
    {
      question: 'What makes BarakaZetu different from other music apps?',
      answer: 'BarakaZetu is exclusively for faith-based content. We only feature Gospel, Choir, and Qaswida music, ensuring a pure religious music experience without mixed secular content.',
    },
    {
      question: 'How do I follow my favorite artists?',
      answer: 'Visit any artist\'s profile and tap the Follow button. You\'ll receive notifications when they release new music or go live.',
    },
    {
      question: 'Is BarakaZetu free to use?',
      answer: 'Yes, BarakaZetu is completely free. You can stream unlimited music, download songs, and access all radio stations at no cost.',
    },
    {
      question: 'How can I join prayer groups?',
      answer: 'Go to the Community section and navigate to the Groups tab. Browse available prayer groups and tap Join to become a member.',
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
              <HelpCircle className="w-6 h-6" />
              Help & Support
            </h2>
            <p className="text-sm text-muted-foreground">
              We're here to help you
            </p>
          </div>
        </div>
      </div>

      <ScrollArea className="flex-1 pb-32">
        <div className="px-6 py-4">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <h3 className="mb-4">Contact Us</h3>
            <div className="space-y-3">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <motion.button
                    key={method.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={method.action}
                    className="w-full flex items-center gap-4 p-4 glass glass-border rounded-2xl premium-shadow"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${method.color} rounded-xl flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="mb-1">{method.title}</p>
                      <p className="text-sm text-muted-foreground">{method.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mb-6"
          >
            <h3 className="mb-4">Resources</h3>
            <div className="space-y-3">
              {quickLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.button
                    key={link.title}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={link.action}
                    className="w-full flex items-center gap-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-2xl transition-colors"
                  >
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 text-left">
                      <p>{link.title}</p>
                      <p className="text-sm text-muted-foreground">{link.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground" />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* FAQs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3 className="mb-4">Frequently Asked Questions</h3>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="glass glass-border rounded-2xl px-4 premium-shadow"
                >
                  <AccordionTrigger className="text-left hover:no-underline py-4">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground pb-4">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>

          {/* App Version */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-6 p-4 glass glass-border rounded-2xl text-center premium-shadow"
          >
            <p className="text-sm text-muted-foreground mb-2">
              BarakaZetu Version 1.0.0
            </p>
            <p className="text-xs text-muted-foreground">
              © 2024 BarakaZetu. All rights reserved.
            </p>
          </motion.div>
        </div>
      </ScrollArea>
    </div>
  );
}

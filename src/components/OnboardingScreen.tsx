import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface OnboardingScreenProps {
  icon: ReactNode;
  title: string;
  description: string;
  index: number;
  total: number;
}

export function OnboardingScreen({ icon, title, description, index, total }: OnboardingScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center px-8 py-12 h-full"
    >
      <div className="flex-1 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mb-8"
        >
          {icon}
        </motion.div>
      </div>

      <div className="flex-1 flex flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="mb-4 max-w-md"
        >
          {title}
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="text-muted-foreground max-w-sm mb-12"
        >
          {description}
        </motion.p>

        <div className="flex gap-2 mt-auto">
          {Array.from({ length: total }).map((_, i) => (
            <motion.div
              key={i}
              initial={false}
              animate={{
                scale: i === index ? 1.2 : 1,
                backgroundColor: i === index ? '#00FF66' : '#E0E0E0',
              }}
              transition={{ duration: 0.3 }}
              className="w-2.5 h-2.5 rounded-full"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}

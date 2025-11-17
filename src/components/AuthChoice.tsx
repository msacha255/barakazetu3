import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Music2 } from 'lucide-react';

interface AuthChoiceProps {
  onSignIn: () => void;
  onSignUp: () => void;
}

export function AuthChoice({ onSignIn, onSignUp }: AuthChoiceProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-between h-full px-8 py-12"
    >
      {/* Logo and Title */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mb-8"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-[#00FF66] to-[#00CC52] rounded-3xl flex items-center justify-center shadow-2xl">
            <Music2 className="w-12 h-12 text-black" />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="mb-3"
        >
          BarakaZetu
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.4 }}
          className="text-muted-foreground text-center max-w-xs"
        >
          Your digital sanctuary for faith-based music
        </motion.p>
      </div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        className="w-full space-y-4"
      >
        <Button
          onClick={onSignUp}
          className="w-full h-14 rounded-full bg-[#00FF66] hover:bg-[#00DD5A] text-black transition-all transform active:scale-95"
        >
          Create Account
        </Button>

        <Button
          onClick={onSignIn}
          variant="outline"
          className="w-full h-14 rounded-full border-2 border-gray-200 hover:bg-gray-50 transition-all transform active:scale-95"
        >
          Sign In
        </Button>

        <p className="text-center text-sm text-muted-foreground pt-4">
          By continuing, you agree to our Terms of Service and Privacy Policy
        </p>
      </motion.div>
    </motion.div>
  );
}

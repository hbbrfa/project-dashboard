import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Smartphone } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [letterIndex, setLetterIndex] = useState(0);
  const text = "ArsFonee";

  useEffect(() => {
    // Animate letters one by one
    if (letterIndex < text.length) {
      const timer = setTimeout(() => {
        setLetterIndex(letterIndex + 1);
      }, 150); // 150ms per letter
      return () => clearTimeout(timer);
    } else {
      // After all letters appear, wait 1 second then transition to login
      const timer = setTimeout(() => {
        onComplete();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [letterIndex, onComplete, text.length]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-[#0a0f1e] via-[#0f1729] to-[#0a0f1e] flex items-center justify-center overflow-hidden">
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"
          style={{ top: '20%', left: '20%' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          style={{ bottom: '20%', right: '20%' }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.5, 0.3, 0.5],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8">
        {/* Logo Icon with rotation and scale animation */}
        <motion.div
          initial={{ scale: 0, rotate: -180, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 15,
            duration: 1
          }}
          className="relative"
        >
          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-teal-400 to-blue-500 rounded-2xl blur-xl"
            animate={{
              opacity: [0.5, 0.8, 0.5],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
          
          {/* Icon */}
          <div className="relative bg-gradient-to-br from-teal-400 to-blue-500 p-6 rounded-2xl shadow-2xl">
            <Smartphone className="w-16 h-16 text-white" strokeWidth={2} />
          </div>
        </motion.div>

        {/* Brand name with letter by letter animation */}
        <div className="flex gap-1">
          {text.split('').map((letter, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={
                index < letterIndex
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: 20, scale: 0.8 }
              }
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 20
              }}
              className="text-6xl font-bold bg-gradient-to-r from-teal-400 via-blue-400 to-teal-400 bg-clip-text text-transparent"
              style={{
                textShadow: '0 0 30px rgba(94, 234, 212, 0.3)',
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Subtitle with fade in */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: letterIndex >= text.length ? 1 : 0 }}
          transition={{ duration: 0.5 }}
          className="text-gray-400 text-lg tracking-wider"
        >
          Admin Dashboard
        </motion.p>

        {/* Loading indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: letterIndex >= text.length ? 1 : 0 }}
          className="flex gap-2 mt-4"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 bg-teal-400 rounded-full"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

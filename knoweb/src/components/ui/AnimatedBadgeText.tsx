'use client';

import { motion } from 'framer-motion';

interface AnimatedBadgeTextProps {
  text: string;
}

export function AnimatedBadgeText({ text }: AnimatedBadgeTextProps) {
  const letters = Array.from(text);

  return (
    <motion.span
      style={{ display: 'inline-flex', overflow: 'hidden' }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.035,
          },
        },
      }}
    >
      {letters.map((char, index) => (
        <motion.span
          key={index}
          style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
          variants={{
            hidden: { opacity: 0, y: 6 },
            visible: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.25, ease: 'easeOut' },
            },
          }}
        >
          {char}
        </motion.span>
      ))}
    </motion.span>
  );
}

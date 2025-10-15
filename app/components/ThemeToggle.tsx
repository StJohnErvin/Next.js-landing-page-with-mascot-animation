
'use client';
import { motion } from 'framer-motion';
import { useTheme } from './providers';
export default function ThemeToggle(){
  const { theme, setTheme, triggerWink } = useTheme();
  return (
    <motion.button className="control-chip" whileTap={{ scale:.92 }} whileHover={{ scale:1.05 }}
      onClick={()=>{ setTheme(theme==='light'?'dark':'light'); triggerWink(); }} aria-label="Toggle theme">
      {theme==='light'?'🌞 Light':'🌚 Dark'}
    </motion.button>
  );
}

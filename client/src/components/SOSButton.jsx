import { motion } from "framer-motion";

export default function SOSButton({ onClick, disabled }) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      animate={{ scale: [1, 1.08, 1] }}
      transition={{ repeat: Infinity, duration: 1.2 }}
      className="fixed bottom-8 right-6 z-40 w-20 h-20 rounded-full bg-red-600 text-white text-xl font-bold shadow-[0_8px_30px_rgba(239,68,68,0.65)] disabled:opacity-60"
    >
      SOS
    </motion.button>
  );
}

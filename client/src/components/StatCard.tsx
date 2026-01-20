import { motion } from "framer-motion";

interface StatCardProps {
  label: string;
  value: string | number;
  delay?: number;
}

export function StatCard({ label, value, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="bg-zinc-900/50 border border-white/5 p-6 md:p-8 backdrop-blur-sm group hover:border-white/20 transition-colors duration-300"
    >
      <h3 className="text-xs font-mono uppercase tracking-widest text-gray-500 mb-2">{label}</h3>
      <p className="text-2xl md:text-3xl font-display font-medium text-white group-hover:text-gray-200 transition-colors">
        {value}
      </p>
    </motion.div>
  );
}

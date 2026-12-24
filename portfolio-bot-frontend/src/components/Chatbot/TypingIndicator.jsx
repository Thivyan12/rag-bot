import { motion } from "framer-motion";
import { LuSparkles } from "react-icons/lu";

const dotTransition = (delay) => ({
  duration: 0.65,
  repeat: Infinity,
  ease: "easeInOut",
  delay,
});

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="flex items-start gap-3"
    >
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-white text-zinc-800 shadow-sm dark:border-zinc-800 dark:bg-[#13161E] dark:text-zinc-200">
        <LuSparkles className="h-3.5 w-3.5" />
      </div>

      <div className="inline-flex items-center gap-2.5 rounded-2xl rounded-tl-sm border border-zinc-200/80 bg-white px-4 py-3 shadow-sm dark:border-zinc-800/90 dark:bg-[#13161E]">
        <div className="flex items-center gap-1">
          {[0, 1, 2].map((index) => (
            <motion.span
              key={index}
              className="h-1.5 w-1.5 rounded-full bg-zinc-400 dark:bg-zinc-500"
              animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
              transition={dotTransition(index * 0.14)}
            />
          ))}
        </div>
        <span className="text-xs text-zinc-400 dark:text-zinc-500">
          Thinking
        </span>
      </div>
    </motion.div>
  );
}

export default TypingIndicator;

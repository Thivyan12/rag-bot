import { motion } from "framer-motion";

const dotTransition = (delay) => ({
  duration: 0.6,
  repeat: Infinity,
  ease: "easeInOut",
  delay,
});

function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-3">
        {[0, 1, 2].map((index) => (
          <motion.span
            key={index}
            className="h-1.5 w-1.5 rounded-full bg-gray-400"
            animate={{ y: [0, -4, 0] }}
            transition={dotTransition(index * 0.15)}
          />
        ))}
      </div>
    </div>
  );
}

export default TypingIndicator;

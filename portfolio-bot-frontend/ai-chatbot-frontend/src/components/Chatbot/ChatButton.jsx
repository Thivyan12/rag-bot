import { motion } from "framer-motion";
import { IoChatbubbleEllipsesOutline, IoClose } from "react-icons/io5";

function ChatButton({ isOpen, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={isOpen ? "Close chat" : "Open chat"}
      className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-black text-white shadow-lg cursor-pointer"
      whileHover={{ scale: 1.08, boxShadow: "0 12px 30px rgba(0,0,0,0.35)" }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <motion.div
        key={isOpen ? "close" : "chat"}
        initial={{ opacity: 0, rotate: -45 }}
        animate={{ opacity: 1, rotate: 0 }}
        transition={{ duration: 0.2 }}
      >
        {isOpen ? (
          <IoClose size={28} />
        ) : (
          <IoChatbubbleEllipsesOutline size={28} />
        )}
      </motion.div>
    </motion.button>
  );
}

export default ChatButton;

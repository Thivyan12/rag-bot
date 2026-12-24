import { motion } from "framer-motion";
import ChatHeader from "./ChatHeader.jsx";
import ChatMessages from "./ChatMessages.jsx";
import ChatInput from "./ChatInput.jsx";

const windowVariants = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 60 },
};

function ChatWindow({ messages, isTyping, isLoading, onClose, onSend }) {
  return (
    <motion.div
      variants={windowVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-4 z-40 flex flex-col overflow-hidden rounded-[20px] bg-white shadow-2xl sm:inset-auto sm:bottom-24 sm:right-6 sm:h-[560px] sm:w-[340px] lg:bottom-[100px] lg:h-[620px] lg:w-[380px]"
    >
      <ChatHeader onClose={onClose} />
      <ChatMessages messages={messages} isTyping={isTyping} />
      <ChatInput onSend={onSend} disabled={isLoading} />
    </motion.div>
  );
}

export default ChatWindow;

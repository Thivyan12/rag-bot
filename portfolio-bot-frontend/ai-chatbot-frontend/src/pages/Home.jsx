import { AnimatePresence } from "framer-motion";
import ChatButton from "../components/Chatbot/ChatButton.jsx";
import ChatWindow from "../components/Chatbot/ChatWindow.jsx";
import { useChat } from "../hooks/useChat.js";

function Home() {
  const {
    isOpen,
    messages,
    isLoading,
    isTyping,
    toggleChat,
    closeChat,
    sendUserMessage,
  } = useChat();

  return (
    <div className="min-h-[2500px] w-full bg-white">
      <AnimatePresence>
        {isOpen && (
          <ChatWindow
            messages={messages}
            isTyping={isTyping}
            isLoading={isLoading}
            onClose={closeChat}
            onSend={sendUserMessage}
          />
        )}
      </AnimatePresence>

      <ChatButton isOpen={isOpen} onClick={toggleChat} />
    </div>
  );
}

export default Home;

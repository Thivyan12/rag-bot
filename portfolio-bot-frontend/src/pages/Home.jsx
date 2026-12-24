import ChatHeader from "../components/Chatbot/ChatHeader.jsx";
import ChatMessages from "../components/Chatbot/ChatMessages.jsx";
import ChatInput from "../components/Chatbot/ChatInput.jsx";
import { useChat } from "../hooks/useChat.js";
import { useTheme } from "../hooks/useTheme.js";

function Home() {
  const { messages, isLoading, sendUserMessage, retryMessage, clearChat } =
    useChat();
  const { isDark, toggleTheme } = useTheme();

  return (
    <main className="flex h-[100dvh] w-full flex-col overflow-hidden bg-[#F9FAFB] text-zinc-900 transition-colors duration-200 dark:bg-[#0B0D12] dark:text-zinc-100">
      <ChatHeader
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onNewChat={clearChat}
        hasMessages={messages.length > 0}
        isLoading={isLoading}
      />

      <ChatMessages
        messages={messages}
        isLoading={isLoading}
        onSelectPrompt={sendUserMessage}
        onRetry={retryMessage}
      />

      <ChatInput onSend={sendUserMessage} disabled={isLoading} />
    </main>
  );
}

export default Home;

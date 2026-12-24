import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LuArrowDown, LuSparkles } from "react-icons/lu";
import MessageBubble from "./MessageBubble.jsx";
import TypingIndicator from "./TypingIndicator.jsx";

const SUGGESTED_PROMPTS = [
  {
    title: "Projects",
    prompt: "What projects has Thivyan built?",
  },
  {
    title: "Tech Stack",
    prompt: "What are his core technical skills and tools?",
  },
  {
    title: "Experience",
    prompt: "Tell me about his work experience and internships.",
  },
  {
    title: "Achievements",
    prompt: "What hackathons or achievements does he have?",
  },
];

function ChatMessages({ messages, isLoading, onSelectPrompt, onRetry }) {
  const scrollContainerRef = useRef(null);
  const bottomRef = useRef(null);
  const isNearBottomRef = useRef(true);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const scrollToBottom = useCallback((behavior = "smooth") => {
    bottomRef.current?.scrollIntoView({ behavior, block: "end" });
  }, []);

  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    const nearBottom = distanceFromBottom < 96;
    isNearBottomRef.current = nearBottom;
    setShowScrollButton(!nearBottom && messages.length > 0);
  }, [messages.length]);

  useEffect(() => {
    if (isNearBottomRef.current) {
      scrollToBottom("smooth");
    }
  }, [messages, isLoading, scrollToBottom]);

  const handleContentGrow = useCallback(() => {
    if (isNearBottomRef.current) {
      scrollToBottom("auto");
    }
  }, [scrollToBottom]);

  const isEmpty = messages.length === 0 && !isLoading;

  return (
    <div className="relative flex-1 overflow-hidden">
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="chat-scroll h-full overflow-y-auto"
      >
        {isEmpty ? (
          <div className="mx-auto flex min-h-full max-w-2xl flex-col items-center justify-center px-4 py-12 text-center sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-200/80 bg-white text-zinc-900 shadow-sm dark:border-zinc-800 dark:bg-[#13161E] dark:text-zinc-100">
                <LuSparkles className="h-6 w-6" />
              </div>

              <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
                How can I help you today?
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
                Ask me anything about Thivyan&apos;s projects, technical skills,
                experience, education, or achievements.
              </p>

              <div className="mt-8 grid w-full max-w-xl grid-cols-1 gap-2.5 sm:grid-cols-2">
                {SUGGESTED_PROMPTS.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => onSelectPrompt(item.prompt)}
                    className="group flex flex-col items-start rounded-2xl border border-zinc-200/90 bg-white px-4 py-3.5 text-left shadow-sm transition duration-150 hover:border-zinc-300 hover:bg-zinc-50/80 active:scale-[0.99] dark:border-zinc-800/90 dark:bg-[#13161E] dark:hover:border-zinc-700 dark:hover:bg-[#181C26]"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400 transition-colors group-hover:text-zinc-600 dark:text-zinc-500 dark:group-hover:text-zinc-300">
                      {item.title}
                    </span>
                    <span className="mt-1 text-sm font-medium text-zinc-700 dark:text-zinc-200">
                      {item.prompt}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 sm:px-6">
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                onRetry={onRetry}
                onContentGrow={handleContentGrow}
              />
            ))}

            {isLoading && <TypingIndicator />}

            <div ref={bottomRef} className="h-2" />
          </div>
        )}
      </div>

      {/* Floating Scroll-to-Bottom Button */}
      <AnimatePresence>
        {showScrollButton && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.92 }}
            transition={{ duration: 0.18 }}
            onClick={() => scrollToBottom("smooth")}
            aria-label="Scroll to latest message"
            className="absolute bottom-3 left-1/2 z-10 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white/95 text-zinc-700 shadow-md backdrop-blur-sm transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-[#181C26]/95 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            <LuArrowDown className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ChatMessages;

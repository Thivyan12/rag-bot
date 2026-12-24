import { useCallback, useRef, useState } from "react";
import { sendMessage } from "../services/chatService.js";

const WELCOME_MESSAGE = {
  id: "welcome",
  sender: "bot",
  text: "Hello 👋\n\nWelcome!\nI'm your AI Assistant.\nAsk me anything.",
};

const WELCOME_TYPING_DELAY = 1200;

export function useChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  const hasGreetedRef = useRef(false);

  const showWelcomeMessage = useCallback(() => {
    if (hasGreetedRef.current) return;
    hasGreetedRef.current = true;

    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, WELCOME_MESSAGE]);
    }, WELCOME_TYPING_DELAY);
  }, []);

  const openChat = useCallback(() => {
    setIsOpen(true);
    showWelcomeMessage();
  }, [showWelcomeMessage]);

  const closeChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  const toggleChat = useCallback(() => {
    setIsOpen((prevOpen) => {
      const nextOpen = !prevOpen;
      if (nextOpen) {
        showWelcomeMessage();
      }
      return nextOpen;
    });
  }, [showWelcomeMessage]);

  const sendUserMessage = useCallback(async (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);
    setIsTyping(true);

    try {
      const reply = await sendMessage(trimmed);

      if (reply) {
        setMessages((prev) => [
          ...prev,
          { id: `bot-${Date.now()}`, sender: "bot", text: reply },
        ]);
      }
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  }, []);

  return {
    isOpen,
    messages,
    isLoading,
    isTyping,
    openChat,
    closeChat,
    toggleChat,
    sendUserMessage,
  };
}

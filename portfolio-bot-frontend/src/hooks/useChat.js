import { useCallback, useEffect, useRef, useState } from "react";
import { sendMessage } from "../services/chatService.js";

const SESSION_STORAGE_KEY = "portfolio_chat_session";

function createSessionId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `session-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getOrCreateSessionId() {
  try {
    let id = sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!id) {
      id = createSessionId();
      sessionStorage.setItem(SESSION_STORAGE_KEY, id);
    }
    return id;
  } catch {
    return createSessionId();
  }
}

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(getOrCreateSessionId);

  const abortControllerRef = useRef(null);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const requestReply = useCallback(
    async (question, activeSessionId) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      setIsLoading(true);

      try {
        const reply = await sendMessage(
          question,
          activeSessionId,
          controller.signal
        );

        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            sender: "bot",
            text: reply,
            timestamp: Date.now(),
            isError: false,
          },
        ]);
      } catch (error) {
        if (error.name === "AbortError") return;

        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            sender: "bot",
            text:
              error.message ||
              "Something went wrong while contacting the assistant.",
            timestamp: Date.now(),
            isError: true,
            retryText: question,
          },
        ]);
      } finally {
        if (abortControllerRef.current === controller) {
          setIsLoading(false);
          abortControllerRef.current = null;
        }
      }
    },
    []
  );

  const sendUserMessage = useCallback(
    async (text) => {
      const trimmed = text.trim();
      if (!trimmed || isLoading) return;

      const userMessage = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: "user",
        text: trimmed,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, userMessage]);
      await requestReply(trimmed, sessionId);
    },
    [isLoading, requestReply, sessionId]
  );

  const retryMessage = useCallback(
    async (errorMessageId, retryText) => {
      if (!retryText || isLoading) return;
      setMessages((prev) => prev.filter((msg) => msg.id !== errorMessageId));
      await requestReply(retryText, sessionId);
    },
    [isLoading, requestReply, sessionId]
  );

  const clearChat = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsLoading(false);
    setMessages([]);

    const freshId = createSessionId();
    try {
      sessionStorage.setItem(SESSION_STORAGE_KEY, freshId);
    } catch {
      // Ignore storage errors
    }
    setSessionId(freshId);
  }, []);

  return {
    messages,
    isLoading,
    sendUserMessage,
    retryMessage,
    clearChat,
  };
}

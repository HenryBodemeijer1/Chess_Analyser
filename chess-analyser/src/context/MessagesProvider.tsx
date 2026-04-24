import { useState, useCallback } from "react";
import { MessagesContext } from "./MessagesContext";
import type { Message, MessageType } from "../types/Message";

export function MessagesProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<Message[]>([]);

  function addMessage(text: string, type: MessageType) {
    const newMessage: Message = {
      id: crypto.randomUUID(),
      text,
      type,
      createdAt: new Date().toISOString(),
      read: false,
    };

    setMessages((prev) => [newMessage, ...prev]);
  }

  const markAllAsRead = useCallback(() => {
    setMessages((prev) =>
      prev.map((m) =>
        m.read ? m : ({ ...m, read: true }))
    );
  }, []);

  function clearMessages() {
    setMessages([]);
  }

  return (
    <MessagesContext.Provider
      value={{
        messages,
        addMessage,
        markAllAsRead,
        clearMessages,
      }}
    >
      {children}
    </MessagesContext.Provider>
  );
}


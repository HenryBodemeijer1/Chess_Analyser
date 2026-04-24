import { createContext } from "react";
import type { Message, MessageType } from "../types/Message";

export type MessagesContextType = {
  messages: Message[];
  addMessage: (text: string, type: MessageType) => void;
  markAllAsRead: () => void;
  clearMessages: () => void;
};

export const MessagesContext = createContext<MessagesContextType | undefined>(
  undefined
);
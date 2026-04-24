export type MessageType = "info" | "success" | "error";

export type Message = {
  id: string;
  text: string;
  type: MessageType;
  createdAt: string;
  read: boolean;
};
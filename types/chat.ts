export type MessageRole = 'USER' | 'AGENT' | 'AI' | 'SYSTEM';
export type MessageStatus = 'SENT' | 'DELIVERED' | 'READ' | 'FAILED';

export interface ChatMessage {
  id: string;
  conversationId: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  status: MessageStatus;
  isDraft?: boolean;
  confidenceScore?: number;
}

export interface Conversation {
  id: string;
  customerId: string;
  agentId?: string;
  ticketId?: string;
  status: 'ACTIVE' | 'RESOLVED' | 'BOT_HANDLED';
  channel: 'IN_APP' | 'WHATSAPP' | 'TELEGRAM' | 'EMAIL';
  createdAt: string;
  lastMessageAt: string;
}

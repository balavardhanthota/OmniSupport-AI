import { create } from 'zustand';
import { ChatMessage, Conversation } from '@/types/chat';

interface ChatState {
  activeConversation: Conversation | null;
  conversations: Conversation[];
  messages: Record<string, ChatMessage[]>;
  setActiveConversation: (convo: Conversation | null) => void;
  addMessage: (convoId: string, message: ChatMessage) => void;
  updateMessage: (convoId: string, messageId: string, updates: Partial<ChatMessage>) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  activeConversation: null,
  conversations: [],
  messages: {},
  setActiveConversation: (convo) => set({ activeConversation: convo }),
  addMessage: (convoId, message) => set((state) => ({
    messages: {
      ...state.messages,
      [convoId]: [...(state.messages[convoId] || []), message]
    }
  })),
  updateMessage: (convoId, messageId, updates) => set((state) => ({
    messages: {
      ...state.messages,
      [convoId]: (state.messages[convoId] || []).map(msg => 
        msg.id === messageId ? { ...msg, ...updates } : msg
      )
    }
  })),
}));

import { create } from 'zustand';
import { toast } from 'react-toastify';

const generateMockMessages = (page = 1, limit = 20) => {
  return Array.from({ length: limit }, (_, i) => ({
    id: `msg-${page}-${i}`,
    sender: i % 2 === 0 ? 'ai' : 'user',
    text: `Mock message ${i + 1 + (page - 1) * limit}`,
    timestamp: Date.now() - i * 60000,
  }));
};

const generateAIResponse = (userMessage) => {
  const responses = [
    "That's an interesting point! Let me think about that...",
    "I understand what you're saying. Here's my perspective...",
    "Great question! Based on my knowledge, I would say...",
    "I appreciate you sharing that. Let me provide some insights...",
    "That's a fascinating topic. Here's what I think...",
    "I see where you're coming from. Let me elaborate...",
    "Thanks for bringing that up. Here's my take on it...",
    "Interesting perspective! Let me add to that...",
    "I find that really thought-provoking. Here's my response...",
    "Good point! Let me share my thoughts on this..."
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
};

export const useChatStore = create((set, get) => ({
  chatrooms: JSON.parse(localStorage.getItem('chatrooms')) || [],
  messages: {},
  isLoading: false,
  isTyping: false,
  typingTimeout: null,

  createChatroom: (title) => {
    const newRoom = {
      id: Date.now().toString(),
      title,
      createdAt: Date.now(),
    };
    const updated = [...get().chatrooms, newRoom];
    localStorage.setItem('chatrooms', JSON.stringify(updated));
    set({ chatrooms: updated });
    toast.success('Chatroom created successfully!');
    return newRoom;
  },

  deleteChatroom: (id) => {
    const updated = get().chatrooms.filter((room) => room.id !== id);
    localStorage.setItem('chatrooms', JSON.stringify(updated));
    set({ chatrooms: updated });
    toast.success('Chatroom deleted successfully!');
  },

  getMessagesByChatroom: (chatroomId) => {
    return get().messages[chatroomId] || [];
  },

  sendMessage: (chatroomId, message) => {
    const newMsg = {
      ...message,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };

    const updatedMessages = [...(get().messages[chatroomId] || []), newMsg];
    set((state) => ({
      messages: { ...state.messages, [chatroomId]: updatedMessages },
    }));

    toast.success('Message sent!');

    const { typingTimeout } = get();
    if (typingTimeout) {
      clearTimeout(typingTimeout);
    }

    // Simulate Gemini typing with throttling
    set({ isTyping: true });
    
    const typingDelay = Math.random() * 2000 + 1000; 
    const responseDelay = Math.random() * 2000 + 2000; 
    
    const newTypingTimeout = setTimeout(() => {
      set({ isTyping: false });
      
      setTimeout(() => {
        const aiReply = {
          id: Date.now().toString(),
          sender: 'ai',
          text: generateAIResponse(message.text),
          timestamp: Date.now(),
        };

        const currentMessages = get().messages[chatroomId] || [];
        const withAi = [...currentMessages, aiReply];
        set((state) => ({
          messages: { ...state.messages, [chatroomId]: withAi },
        }));
      }, responseDelay);
    }, typingDelay);

    set({ typingTimeout: newTypingTimeout });
  },

  fetchOlderMessages: (chatroomId, page = 1) => {
    set({ isLoading: true });
    setTimeout(() => {
      const older = generateMockMessages(page);
      const existing = get().messages[chatroomId] || [];
      set((state) => ({
        messages: {
          ...state.messages,
          [chatroomId]: [...older, ...existing],
        },
        isLoading: false,
      }));
    }, 1000);
  },

  clearTyping: () => {
    const { typingTimeout } = get();
    if (typingTimeout) {
      clearTimeout(typingTimeout);
      set({ isTyping: false, typingTimeout: null });
    }
  },
}));

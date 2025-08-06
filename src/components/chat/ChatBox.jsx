import React, { useEffect, useRef, useState } from 'react';
import { useChatStore } from '../../store/chatStore';
import { Copy, Check, Bot, User } from 'lucide-react';
import Skeleton from '../ui/Skeleton';
import TypingIndicator from './TypingIndicator';

const ChatBox = ({ chatroomId }) => {
  const { getMessagesByChatroom, isLoading, fetchOlderMessages, isTyping } = useChatStore();
  const messages = getMessagesByChatroom(chatroomId);
  const containerRef = useRef(null);
  const topRef = useRef(null);
  const bottomRef = useRef(null);
  const [page, setPage] = useState(1);
  const [copiedId, setCopiedId] = useState(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Infinite scroll for older messages
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isLoading) {
          fetchOlderMessages(chatroomId, page + 1);
          setPage(p => p + 1);
        }
      },
      { threshold: 0.1 }
    );
    
    if (topRef.current) {
      observer.observe(topRef.current);
    }

    return () => observer.disconnect();
  }, [chatroomId, page, isLoading, fetchOlderMessages]);

  const handleCopy = async (text, messageId) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(messageId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div
        ref={containerRef}
        className="flex-1 overflow-y-auto px-6 py-4 space-y-6"
      >
        {/* Loading skeletons for older messages */}
        {isLoading && (
          <div className="space-y-6">
            {[...Array(3)].map((_, idx) => (
              <Skeleton key={`skeleton-${idx}`} />
            ))}
          </div>
        )}

        {/* Top ref for infinite scroll */}
        <div ref={topRef} className="h-4" />

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${
              msg.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}
          >
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
              msg.sender === 'user' 
                ? 'bg-gradient-to-r from-blue-500 to-purple-600' 
                : 'bg-gradient-to-r from-gray-500 to-gray-600'
            }`}>
              {msg.sender === 'user' ? (
                <User className="w-4 h-4 text-white" />
              ) : (
                <Bot className="w-4 h-4 text-white" />
              )}
            </div>

            <div className={`flex-1 max-w-2xl ${msg.sender === 'user' ? 'text-right' : ''}`}>
              <div
                className={`relative group inline-block ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                    : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-600'
                } rounded-2xl px-4 py-3 shadow-lg`}
              >
                {msg.image ? (
                  <div className="space-y-3">
                    <img 
                      src={msg.image} 
                      alt="uploaded" 
                      className="max-w-xs rounded-xl shadow-sm" 
                    />
                    {msg.text && <p className="text-sm">{msg.text}</p>}
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap break-words">{msg.text}</p>
                )}
                
                <button
                  onClick={() => handleCopy(msg.text || '', msg.id)}
                  className={`absolute -top-2 -right-2 p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 ${
                    msg.sender === 'user' 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-500'
                  }`}
                  title="Copy message"
                >
                  {copiedId === msg.id ? (
                    <Check size={12} />
                  ) : (
                    <Copy size={12} />
                  )}
                </button>
              </div>
              
              <div className={`text-xs text-gray-500 dark:text-gray-400 mt-2 ${
                msg.sender === 'user' ? 'text-right' : 'text-left'
              }`}>
                {formatTimestamp(msg.timestamp)}
              </div>
            </div>
          </div>
        ))}

        {isTyping && <TypingIndicator />}

        <div ref={bottomRef} className="h-4" />
      </div>
    </div>
  );
};

export default ChatBox;

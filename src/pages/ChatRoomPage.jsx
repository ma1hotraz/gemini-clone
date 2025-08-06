import React, { useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ChatBox from '../components/chat/ChatBox';
import MessageInput from '../components/chat/MessageInput';
import ChatHeader from '../components/chat/ChatHeader';
import { useChatStore } from '../store/chatStore';

const ChatRoomPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { chatrooms, clearTyping } = useChatStore();
  const chatroom = chatrooms.find(room => room.id === id);

  // Redirect if chatroom doesn't exist
  useEffect(() => {
    if (!chatroom) {
      navigate('/dashboard');
    }
  }, [chatroom, navigate]);

  // Cleanup typing indicator on unmount
  useEffect(() => {
    return () => {
      clearTyping();
    };
  }, [clearTyping]);

  if (!chatroom) {
    return null;
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      <ChatHeader chatroomId={id} />
      
      <div className="flex-1 overflow-hidden">
        <ChatBox chatroomId={id} />
      </div>

      <MessageInput chatroomId={id} />
    </div>
  );
};

export default ChatRoomPage;

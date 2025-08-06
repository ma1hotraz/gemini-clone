import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MoreVertical, Bot, Sparkles } from 'lucide-react';
import DarkModeToggle from '../ui/DarkModeToggle';
import { useChatStore } from '../../store/chatStore';

const ChatHeader = ({ chatroomId }) => {
  const navigate = useNavigate();
  const { chatrooms } = useChatStore();
  const chatroom = chatrooms.find(room => room.id === chatroomId);

  return (
    <div className="flex justify-between items-center px-6 py-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          <span className="hidden sm:inline font-medium">Back</span>
        </button>
      </div>

      <div className="flex-1 text-center">
        <div className="flex items-center justify-center space-x-2">
          <div className="relative">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <div className="absolute -top-1 -right-1">
              <Sparkles className="w-2 h-2 text-yellow-400" />
            </div>
          </div>
          <div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white truncate">
              {chatroom?.title || `Chatroom ${chatroomId}`}
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {chatroom?.createdAt ? new Date(chatroom.createdAt).toLocaleDateString() : ''}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <button className="p-2 text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-white transition-colors rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
          <MoreVertical className="w-5 h-5" />
        </button>
        <DarkModeToggle />
      </div>
    </div>
  );
};

export default ChatHeader;

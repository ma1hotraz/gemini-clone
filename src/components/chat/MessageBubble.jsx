import React from 'react';
import { Copy } from 'lucide-react';

const MessageBubble = ({ message }) => {
  const isUser = message.sender === 'user';

  const handleCopy = () => {
    if (message.text) {
      navigator.clipboard.writeText(message.text);
    }
  };

  return (
    <div
      className={`flex flex-col max-w-xs sm:max-w-md ${
        isUser ? 'ml-auto items-end' : 'items-start'
      }`}
    >
      <div
        className={`relative px-4 py-2 rounded-lg ${
          isUser
            ? 'bg-blue-600 text-white'
            : 'bg-gray-200 dark:bg-gray-700 dark:text-white'
        }`}
      >
        {message.image ? (
          <img src={message.image} alt="uploaded" className="max-w-xs rounded" />
        ) : (
          <p>{message.text}</p>
        )}
        {message.text && (
          <button
            onClick={handleCopy}
            className="absolute bottom-1 right-1 text-xs text-gray-400 hover:text-gray-200"
          >
            <Copy size={12} />
          </button>
        )}
      </div>
      <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
        {new Date(message.timestamp).toLocaleTimeString()}
      </span>
    </div>
  );
};

export default MessageBubble;

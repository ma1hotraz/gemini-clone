import React from 'react';
import { ImageIcon } from 'lucide-react';

const ImageUploadButton = ({ onImageSelect }) => {
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <label className="cursor-pointer">
      <ImageIcon className="w-5 h-5 text-gray-600 dark:text-gray-300" />
      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
        className="hidden"
      />
    </label>
  );
};

export default ImageUploadButton;

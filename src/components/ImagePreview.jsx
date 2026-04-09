import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiMenu } from 'react-icons/fi';
import { ReactSortable } from 'react-sortablejs';

const ImagePreview = ({ images, onRemove, onReorder }) => {
  const sortableImages = images.map((img) => ({
    ...img,
    id: img.id,
  }));

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <ReactSortable
        list={sortableImages}
        setList={onReorder}
        animation={200}
        handle=".drag-handle"
        className="contents"
      >
        {sortableImages.map((image, index) => (
          <motion.div
            key={image.id}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
            className="relative group"
          >
            <div className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-white/20 dark:border-gray-700">
              {/* Image */}
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={image.preview}
                  alt={image.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                
                {/* Overlay with actions */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                  <button
                    onClick={() => onRemove(index)}
                    className="p-2 bg-red-500 rounded-full text-white hover:bg-red-600 transition-colors transform hover:scale-110"
                  >
                    <FiX className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Drag handle */}
                <div className="absolute top-2 left-2 cursor-move drag-handle opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="p-1.5 bg-white/90 dark:bg-gray-800/90 rounded-lg shadow-sm">
                    <FiMenu className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                  </div>
                </div>
                
                {/* Index badge */}
                <div className="absolute bottom-2 left-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs px-2 py-1 rounded-full">
                  #{index + 1}
                </div>
              </div>
              
              {/* Info */}
              <div className="p-3">
                <p className="text-sm font-medium text-gray-800 dark:text-white truncate">
                  {image.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {formatFileSize(image.size)}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </ReactSortable>
    </div>
  );
};

export default ImagePreview;
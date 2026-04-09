import React from 'react'
import { motion } from 'framer-motion'
import { FiX, FiTrash2, FiMove } from 'react-icons/fi'

const ImageCard = ({ image, onRemove }) => {
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -4 }}
      className="group relative bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden card-hover"
    >
      {/* Drag Handle */}
      <div className="drag-handle absolute top-2 left-2 z-10 cursor-move p-1.5 bg-black/50 rounded-lg backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity">
        <FiMove className="w-4 h-4 text-white" />
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(image.id)}
        className="absolute top-2 right-2 z-10 p-1.5 bg-red-500 hover:bg-red-600 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
      >
        <FiX className="w-4 h-4 text-white" />
      </button>

      {/* Image Preview */}
      <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img
          src={image.preview}
          alt={image.name}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Image Info */}
      <div className="p-3">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-200 truncate" title={image.name}>
          {image.name.length > 30 ? image.name.substring(0, 27) + '...' : image.name}
        </p>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {formatFileSize(image.size)}
        </p>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  )
}

export default ImageCard
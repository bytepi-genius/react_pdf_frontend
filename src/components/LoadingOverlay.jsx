import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiLoader, FiCheckCircle, FiFileText, FiLayers } from 'react-icons/fi';

const LoadingOverlay = ({ isVisible, progress, mode }) => {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="glass-card max-w-md w-full mx-4 p-8 text-center"
          >
            {/* Animated Icon */}
            <div className="relative mb-6">
              <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-blue-600 to-purple-600 p-0.5">
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-900 flex items-center justify-center">
                  {progress < 100 ? (
                    <FiLoader className="w-12 h-12 text-blue-600 animate-spin" />
                  ) : (
                    <FiCheckCircle className="w-12 h-12 text-green-500" />
                  )}
                </div>
              </div>
              
              {/* Pulse rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-32 h-32 rounded-full border-4 border-blue-400/30 animate-ping"></div>
              </div>
            </div>
            
            {/* Title */}
            <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
              {mode === 'merge' ? 'Creating PDF' : 'Generating PDFs'}
            </h3>
            
            {/* Mode indicator */}
            <div className="flex items-center justify-center gap-2 mb-6">
              {mode === 'merge' ? (
                <>
                  <FiLayers className="text-purple-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Merging {progress}% complete
                  </span>
                </>
              ) : (
                <>
                  <FiFileText className="text-blue-500" />
                  <span className="text-sm text-gray-600 dark:text-gray-300">
                    Processing individual files
                  </span>
                </>
              )}
            </div>
            
            {/* Progress Bar */}
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden mb-4">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
            
            {/* Progress percentage */}
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              {progress}%
            </p>
            
            {/* Status message */}
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              {progress < 100 
                ? 'Please wait while we process your images...' 
                : 'Complete! Preparing download...'}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingOverlay;
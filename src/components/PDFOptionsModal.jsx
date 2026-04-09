import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiLayers, FiFileText, FiArrowRight } from 'react-icons/fi';

const PDFOptionsModal = ({ isOpen, onClose, onConfirm }) => {
  const options = [
    {
      id: 'merge',
      title: 'Merge into Single PDF',
      description: 'Combine all images into one PDF document',
      icon: FiLayers,
      color: 'from-blue-500 to-purple-500',
      benefits: ['Single file', 'Easy to share', 'Sequential pages']
    },
    {
      id: 'separate',
      title: 'Separate PDFs',
      description: 'Create individual PDFs for each image',
      icon: FiFileText,
      color: 'from-purple-500 to-pink-500',
      benefits: ['Individual files', 'Better organization', 'ZIP archive']
    }
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="glass-card max-w-4xl w-full p-6 md:p-8">
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white">
                    Choose Download Option
                  </h2>
                  <p className="text-gray-600 dark:text-gray-300 mt-2">
                    How would you like to download your PDF?
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                >
                  <FiX className="w-6 h-6 text-gray-500" />
                </button>
              </div>

              {/* Options Grid */}
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                {options.map((option) => (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.02, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onConfirm(option.id)}
                    className="relative group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl blur-xl" />
                    <div className="relative bg-white/10 dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-white/20 dark:border-gray-700 hover:border-blue-500 transition-all duration-300">
                      <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${option.color} mb-4`}>
                        <option.icon className="w-6 h-6 text-white" />
                      </div>
                      
                      <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                        {option.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-4">
                        {option.description}
                      </p>
                      
                      <div className="space-y-2">
                        {option.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                            <div className="w-1 h-1 bg-gradient-to-r rounded-full" />
                            {benefit}
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-6 flex justify-end">
                        <div className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400 group-hover:gap-3 transition-all">
                          Select <FiArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Footer Note */}
              <div className="text-center text-sm text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-700 pt-4">
                <p>Your images will be processed securely and deleted after conversion</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default PDFOptionsModal;
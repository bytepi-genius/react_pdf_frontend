import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { motion } from 'framer-motion';
import { FiUpload, FiImage, FiLock } from 'react-icons/fi';
import toast from 'react-hot-toast';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

const ImageUploader = ({ onImagesAdded }) => {
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    // Handle rejected files
    if (rejectedFiles.length > 0) {
      rejectedFiles.forEach(rejection => {
        const { file, errors } = rejection;
        errors.forEach(error => {
          if (error.code === 'file-too-large') {
            toast.error(`❌ ${file.name} is too large (max 10MB)`);
          } else if (error.code === 'file-invalid-type') {
            toast.error(`❌ ${file.name} has an invalid format. Use JPG, PNG, or WEBP`);
          }
        });
      });
    }

    // Process accepted files
    if (acceptedFiles.length > 0) {
      const newImages = acceptedFiles.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        file: file,
        preview: URL.createObjectURL(file),
        name: file.name,
        size: file.size,
      }));
      
      onImagesAdded(newImages);
    }
  }, [onImagesAdded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
      'image/gif': ['.gif'],
    },
    maxSize: MAX_FILE_SIZE,
    multiple: true,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
    >
      <div
        {...getRootProps()}
        className={`
          border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer
          transition-all duration-300 ease-in-out
          ${isDragActive 
            ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/20 scale-[1.01]' 
            : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500'
          }
          glass-card hover:shadow-2xl
        `}
      >
        <input {...getInputProps()} />
        
        <div className="flex flex-col items-center space-y-4">
          <motion.div
            animate={isDragActive ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.3 }}
            className="p-4 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full"
          >
            <FiUpload className="w-12 h-12 text-blue-600 dark:text-blue-400" />
          </motion.div>
          
          <div>
            <p className="text-xl font-semibold text-gray-800 dark:text-white">
              {isDragActive ? 'Drop your images here' : 'Drag & drop images here'}
            </p>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              or click to browse
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1">
              <FiImage className="w-4 h-4" />
              JPG, PNG, WEBP, GIF
            </span>
            <span className="flex items-center gap-1">
              <FiLock className="w-4 h-4" />
              Up to 10MB each
            </span>
            <span>Multiple files supported</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ImageUploader;
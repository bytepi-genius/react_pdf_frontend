import React, { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { FiUploadCloud } from 'react-icons/fi'

const UploadArea = ({ onImagesAdded }) => {
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    if (rejectedFiles.length > 0) {
      rejectedFiles.forEach(rejection => {
        console.error('Rejected file:', rejection)
      })
    }
    
    const validFiles = acceptedFiles.filter(file => 
      file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024
    )
    
    if (validFiles.length > 0) {
      onImagesAdded(validFiles)
    }
  }, [onImagesAdded])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    maxSize: 10 * 1024 * 1024,
    multiple: true
  })

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="w-full"
    >
      <div
        {...getRootProps()}
        className={`
          relative cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300
          ${isDragActive 
            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' 
            : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 dark:hover:border-blue-500'
          }
          glass-effect p-8 md:p-12
        `}
      >
        <input {...getInputProps()} />
        
        <div className="text-center">
          <motion.div
            initial={{ scale: 1 }}
            animate={{ scale: isDragActive ? 1.1 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <FiUploadCloud className="w-16 h-16 mx-auto text-blue-500 dark:text-blue-400 mb-4" />
          </motion.div>
          
          <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-200 mb-2">
            {isDragActive ? 'Drop your images here' : 'Upload Images'}
          </h3>
          
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Drag & drop or click to select
          </p>
          
          <div className="flex flex-wrap justify-center gap-2 text-sm text-gray-400 dark:text-gray-500">
            <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800">JPG</span>
            <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800">PNG</span>
            <span className="px-2 py-1 rounded bg-gray-100 dark:bg-gray-800">WEBP</span>
          </div>
          
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-4">
            Max 10MB per image • Up to 50 images
          </p>
        </div>
      </div>
    </motion.div>
  )
}

export default UploadArea
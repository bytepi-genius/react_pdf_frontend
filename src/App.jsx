import React, { useState, useCallback } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import ImageUploader from './components/ImageUploader';
import ImagePreview from './components/ImagePreview';
import PDFOptionsModal from './components/PDFOptionsModal';
import LoadingOverlay from './components/LoadingOverlay';
import DarkModeToggle from './components/DarkModeToggle';
import Footer from './components/Footer';

function App() {
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [processingMode, setProcessingMode] = useState(null);

  const handleImagesAdded = useCallback((newImages) => {
    setImages(prev => [...prev, ...newImages]);
    toast.success(`✨ Added ${newImages.length} image(s)`, {
      icon: '📸',
      style: { background: '#10B981', color: '#fff' }
    });
  }, []);

  const handleRemoveImage = useCallback((index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
    toast.success('🗑️ Image removed');
  }, []);

  const handleReorderImages = useCallback((newOrder) => {
    setImages(newOrder);
  }, []);

  const handleConvertClick = () => {
    if (images.length === 0) {
      toast.error('Please upload at least one image', {
        icon: '⚠️',
        style: { background: '#EF4444', color: '#fff' }
      });
      return;
    }
    setShowModal(true);
  };

  const handleConfirmConversion = async (mode) => {
    setShowModal(false);
    setProcessingMode(mode);
    setIsLoading(true);
    setUploadProgress(0);

    const formData = new FormData();
    images.forEach(image => {
      formData.append('images', image.file);
    });
    formData.append('mode', mode);

    try {
      const response = await axios.post('http://localhost:5000/convert-to-pdf', formData, {
        responseType: 'blob',
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total);
          setUploadProgress(percentCompleted);
        },
      });

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      
      // Extract filename from Content-Disposition header if available
      const contentDisposition = response.headers['content-disposition'];
      let filename = mode === 'merge' ? 'image-pdf.pdf' : 'pdfs.zip';
      if (contentDisposition) {
        const match = contentDisposition.match(/filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/);
        if (match && match[1]) {
          filename = match[1].replace(/['"]/g, '');
        }
      }
      
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      const successMessage = mode === 'merge' 
        ? 'PDF generated successfully! 🎉' 
        : 'PDFs generated and zipped! 📦';
      toast.success(successMessage, {
        duration: 5000,
        icon: '✅',
        style: { background: '#10B981', color: '#fff' }
      });
      
      // Clear images after successful conversion
      setTimeout(() => {
        setImages([]);
      }, 2000);
      
    } catch (error) {
      console.error('Conversion error:', error);
      toast.error(error.response?.data?.error || 'Failed to convert images', {
        duration: 5000,
        icon: '❌',
        style: { background: '#EF4444', color: '#fff' }
      });
    } finally {
      setIsLoading(false);
      setUploadProgress(0);
      setProcessingMode(null);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-300 flex flex-col">
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '12px',
            padding: '12px 20px',
            fontWeight: '500',
          },
        }}
      />
      
      <DarkModeToggle />
      
      <div className="flex-1 container mx-auto px-4 py-12 max-w-7xl">
        {/* Header with Logo */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="text-center mb-12"
        >
          <div className="flex justify-center mb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-0.5 shadow-xl"
            >
              <div className="w-full h-full rounded-xl bg-white dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                <img 
                  src="/logo.png" 
                  alt="Image to PDF Converter" 
                  className="w-16 h-16 object-contain"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/64?text=PDF';
                  }}
                />
              </div>
            </motion.div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
            Image to PDF Converter
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
            Transform your images into stunning PDFs with professional quality
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="space-y-8">
          <ImageUploader onImagesAdded={handleImagesAdded} />

          <AnimatePresence>
            {images.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                <div className="flex justify-between items-center flex-wrap gap-4">
                  <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
                    Your Images ({images.length})
                  </h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                    <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                    Drag to reorder
                  </p>
                </div>
                
                <ImagePreview
                  images={images}
                  onRemove={handleRemoveImage}
                  onReorder={handleReorderImages}
                />

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleConvertClick}
                  disabled={isLoading}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group"
                >
                  <span className="relative z-10">
                    {isLoading ? 'Processing...' : '✨ Convert to PDF'}
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <Footer />

      <PDFOptionsModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmConversion}
      />

      <LoadingOverlay 
        isVisible={isLoading} 
        progress={uploadProgress}
        mode={processingMode}
      />
    </div>
  );
}

export default App;
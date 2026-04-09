import React from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiHeart } from 'react-icons/fi';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky bottom-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border-t border-gray-200 dark:border-gray-700 py-4 px-6"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm">
          <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
            <span>Version: v2.0.0</span>
            <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
            <span className="flex items-center gap-1">
              Made with <FiHeart className="text-red-500 w-3 h-3 animate-pulse" /> by
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            <a
              href="https://saif-sys.netlify.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-200"
            >
              <span>Saif Ali</span>
              <FiExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <span className="text-gray-400 dark:text-gray-600">|</span>
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              GitHub
            </a>
            <span className="text-gray-400 dark:text-gray-600">|</span>
            <span className="text-gray-600 dark:text-gray-400">
              © 2024
            </span>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
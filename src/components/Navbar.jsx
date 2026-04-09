import React from 'react'
import { motion } from 'framer-motion'
import { FiSun, FiMoon, FiImage } from 'react-icons/fi'

const Navbar = ({ imageCount, darkMode, toggleDarkMode }) => {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 glass-effect shadow-sm"
    >
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl">
              <FiImage className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Image2PDF
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Convert images to PDF instantly
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {imageCount > 0 && (
              <div className="hidden sm:block px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                  {imageCount} image{imageCount !== 1 ? 's' : ''}
                </span>
              </div>
            )}
            
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              {darkMode ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </motion.nav>
  )
}

export default Navbar
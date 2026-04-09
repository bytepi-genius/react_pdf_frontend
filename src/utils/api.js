import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

export const convertToPDF = async (images) => {
  const formData = new FormData()
  
  images.forEach(image => {
    formData.append('images', image.file)
  })
  
  try {
    const response = await axios.post(`${API_BASE_URL}/convert-to-pdf`, formData, {
      responseType: 'blob',
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total)
        console.log(`Upload Progress: ${percentCompleted}%`)
      }
    })
    
    return response.data
  } catch (error) {
    if (error.response) {
      const text = await error.response.data.text()
      try {
        const errorData = JSON.parse(text)
        throw new Error(errorData.error || 'Conversion failed')
      } catch {
        throw new Error('Failed to convert images. Please try again.')
      }
    }
    throw new Error(error.message || 'Network error')
  }
}

export const healthCheck = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/health`)
    return response.data
  } catch (error) {
    console.error('Health check failed:', error)
    return null
  }
}
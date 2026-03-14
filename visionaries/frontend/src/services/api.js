import axios from 'axios'

const BASE_URL = import.meta.env.VITE_API_URL

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
})

// scan image + question -> get AI response
export const scanImage = async (imageBase64, question) => {
  try {
    const response = await api.post('/scan', {
      image: imageBase64,
      question,
    })
    return response.data
  } catch (error) {
    console.error('Scan error:', error)
    throw error
  }
}

// barcode lookup
export const lookupBarcode = async (barcode) => {
  try {
    const response = await api.get(`/product/${barcode}`)
    return response.data
  } catch (error) {
    console.error('Barcode error:', error)
    throw error
  }
}

// mock response for testing without backend
export const mockScan = async (question) => {
  await new Promise(resolve => setTimeout(resolve, 1500))
  return {
    answer: `This appears to be a bottle of Panadol. Contains paracetamol 500mg. Keep out of reach of children.`,
    confidence: 0.92,
    source: 'ai'
  }
}
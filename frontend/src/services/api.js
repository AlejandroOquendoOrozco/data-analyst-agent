import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000'
})

export const uploadCSV = async (file) => {
  const formData = new FormData()
  formData.append('file', file)
  const response = await api.post('/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  return response.data
}

export const sendMessage = async (message, threadId, csvPath) => {
  const response = await api.post('/chat', {
    message,
    thread_id: threadId,
    csv_path: csvPath
  })
  return response.data
}
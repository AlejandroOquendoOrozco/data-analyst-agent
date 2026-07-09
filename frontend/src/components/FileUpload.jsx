import { useState } from 'react'
import { uploadCSV } from '../services/api'

const FileUpload = ({ onUpload }) => {
  const [uploading, setUploading] = useState(false)
  const [fileName, setFileName] = useState(null)

  const handleFile = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    try {
      const data = await uploadCSV(file)
      setFileName(file.name)
      onUpload(data)
    } catch (err) {
      alert('Error al subir el archivo')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className={`upload-area ${fileName ? 'uploaded' : ''}`}>
      <input
        type="file"
        id="csv-upload"
        accept=".csv"
        onChange={handleFile}
        disabled={uploading}
      />
      <label htmlFor="csv-upload">
        {uploading ? 'Subiendo...' : fileName ? `✓ ${fileName}` : '📂 Haz clic para subir un CSV'}
      </label>
    </div>
  )
}

export default FileUpload
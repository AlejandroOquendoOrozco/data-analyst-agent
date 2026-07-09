import { useState } from 'react'
import FileUpload from './components/FileUpload'
import DataTable from './components/DataTable'
import ChatPanel from './components/ChatPanel'
import './styles/App.css'

function App() {
  const [csvData, setCsvData] = useState(null)

  const handleUpload = (data) => {
    setCsvData(data)
  }

  return (
    <div className="app">
      <div className="sidebar">
        <h1>📊 Analista de Datos IA</h1>
        <p>Sube un CSV y hazle preguntas al agente</p>
        <FileUpload onUpload={handleUpload} />
        {csvData && (
          <DataTable
            columns={csvData.columns}
            shape={csvData.shape}
          />
        )}
      </div>
      <div className="main">
        <ChatPanel csvPath={csvData?.csv_path} />
      </div>
    </div>
  )
}

export default App
const DataTable = ({ columns, shape }) => {
  if (!columns) return null

  return (
    <div className="data-info">
      <h3>Dataset cargado</h3>
      <p>{shape[0]} filas × {shape[1]} columnas</p>
      <p style={{ marginTop: '0.5rem' }}>
        <strong>Columnas:</strong> {columns.join(', ')}
      </p>
    </div>
  )
}

export default DataTable
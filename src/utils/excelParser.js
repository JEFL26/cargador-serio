import xlsx from 'xlsx'

export const parseExcelFile = (filePath) => {
  const workbook = xlsx.readFile(filePath)

  const sheetsData = []

  workbook.SheetNames.forEach((sheetName) => {
    const worksheet = workbook.Sheets[sheetName]

    // Convierte la hoja a JSON
    const rows = xlsx.utils.sheet_to_json(worksheet, {
      defval: null // evita undefined
    })

    // Obtener columnas dinámicamente
    const columns = rows.length > 0 ? Object.keys(rows[0]) : []

    sheetsData.push({
      sheetName,
      columns,
      rows,
      rowCount: rows.length
    })
  })

  return sheetsData
}

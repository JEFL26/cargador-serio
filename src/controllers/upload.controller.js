import path from 'path'
import { parseExcelFile } from '../utils/excelParser.js'
import { saveExcelUpload } from '../services/upload.service.js'

export const uploadExcelFile = async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Archivo requerido' })
  }

  try {
    const filePath = path.resolve(req.file.path)
    const sheets = parseExcelFile(filePath)

    const result = await saveExcelUpload({
      file: req.file,
      sheets
    })

    res.status(201).json({
      message: 'Cargue guardado correctamente',
      uploadId: result.uploadId,
      sheets: sheets.map(s => ({
        sheetName: s.sheetName,
        rowCount: s.rowCount
      }))
    })

  } catch (error) {
    console.error(error)
    res.status(500).json({
      message: 'Error guardando el cargue'
    })
  }
}

export const listUploads = async (req, res) => {
  res.json({
    message: 'Listado de cargues (pendiente)',
    data: []
  })
}

export const getUploadById = async (req, res) => {
  res.json({
    message: 'Detalle de cargue (pendiente)'
  })
}

import { pool } from '../config/db.js'
import { v4 as uuidv4 } from 'uuid'

export const saveExcelUpload = async ({ file, sheets }) => {
  const connection = await pool.getConnection()

  try {
    await connection.beginTransaction()

    // 1. Guardar archivo
    const fileId = uuidv4()

    await connection.query(
      `INSERT INTO file_uploads
       (id, original_name, stored_name, mime_type, size)
       VALUES (?, ?, ?, ?, ?)`,
      [
        fileId,
        file.originalname,
        file.filename,
        file.mimetype,
        file.size
      ]
    )

    // 2. Guardar upload lógico
    const uploadId = uuidv4()
    const totalRows = sheets.reduce((acc, s) => acc + s.rowCount, 0)

    await connection.query(
      `INSERT INTO excel_uploads
       (id, file_id, total_sheets, total_rows)
       VALUES (?, ?, ?, ?)`,
      [
        uploadId,
        fileId,
        sheets.length,
        totalRows
      ]
    )

    // 3. Guardar cada hoja
    for (const sheet of sheets) {
      const sheetId = uuidv4()
      console.log('Rows:', sheet.rows);
      await connection.query(
        `INSERT INTO excel_sheets
         (id, upload_id, sheet_name, columns, rows_data, row_count)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
          sheetId,
          uploadId,
          sheet.sheetName,
          JSON.stringify(sheet.columns),
          JSON.stringify(sheet.rows),
          sheet.rowCount
        ]
      )
    }

    await connection.commit()

    return {
      uploadId,
      fileId
    }

  } catch (error) {
    await connection.rollback()
    throw error
  } finally {
    connection.release()
  }
}

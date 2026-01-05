import { Router } from 'express'
import { uploadExcel } from '../middlewares/multer.middleware.js'
import {
  uploadExcelFile,
  listUploads,
  getUploadById
} from '../controllers/upload.controller.js'

const router = Router()

router.post('/excel', uploadExcel.single('file'), uploadExcelFile)
router.get('/', listUploads)
router.get('/:id', getUploadById)

export default router

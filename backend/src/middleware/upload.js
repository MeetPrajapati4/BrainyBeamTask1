import multer from 'multer'

export const parseImage = multer({
  storage: multer.memoryStorage(), limits: { files: 1, fields: 0, fileSize: 5 * 1024 ** 2 }
}).single('file')

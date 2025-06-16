import multer from 'multer';

const upload = multer({ dest: 'temp/' }); // Temporary storage for uploaded files

export default upload.array('files'); // Middleware to handle multiple file uploads with the field name 'files'


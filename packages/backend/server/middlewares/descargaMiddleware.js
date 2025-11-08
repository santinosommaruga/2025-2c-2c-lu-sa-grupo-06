import multer from 'multer';
import path from 'path'; 

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, process.env.RUTA_IMAGENES_GUARDAR);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});

// Para aceptar solo imagenes
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true); // Acepta el archivo
    } else {
        cb(new Error('Solo se permiten archivos de imagen'), false);
    }
};

// Exporta el middleware 'upload' configurado
export const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 1024 * 1024 * 10 } // Límite de 10MB por archivo
});
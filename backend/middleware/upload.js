import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {

    const allowed = [
        'image/jpeg',
        'image/png',
        'image/jpg',
        'image/gif',
        'application/pdf'
    ];

    if (allowed.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type'), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 2 * 1024 * 1024
    }
});

export default upload;
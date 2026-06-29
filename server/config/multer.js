import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const uploadDir = path.join(__dirname, '../uploads');

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
};

ensureDir(uploadDir);
ensureDir(path.join(uploadDir, 'profiles'));
ensureDir(path.join(uploadDir, 'vehicles'));
ensureDir(path.join(uploadDir, 'services'));

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let folder = 'services';
    if (req.uploadType === 'profile') folder = 'profiles';
    if (req.uploadType === 'vehicle') folder = 'vehicles';
    const dest = path.join(uploadDir, folder);
    ensureDir(dest);
    cb(null, dest);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

const fileFilter = (req, file, cb) => {
  const allowed = /jpeg|jpg|png|gif|webp/;
  const ext = allowed.test(path.extname(file.originalname).toLowerCase());
  const mime = allowed.test(file.mimetype);
  if (ext && mime) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'), false);
  }
};

export const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter,
});

export const getFileUrl = (req, filename, folder = 'services') => {
  if (!filename) return '';
  return `${req.protocol}://${req.get('host')}/uploads/${folder}/${filename}`;
};

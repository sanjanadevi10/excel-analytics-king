const router = require('express').Router();
const c = require('../controllers/uploadController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.use(protect);
router.post('/', upload.single('file'), c.createUpload);
router.get('/', c.listUploads);
router.get('/:id', c.getUpload);
router.post('/:id/analysis', c.saveAnalysis);
router.post('/:id/summary', c.summarize);
router.delete('/:id', c.deleteUpload);

module.exports = router;

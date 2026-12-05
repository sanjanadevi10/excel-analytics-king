const XLSX = require('xlsx');
const Upload = require('../models/Upload');

const MAX_ROWS = 5000;

exports.createUpload = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const wb = XLSX.read(req.file.buffer, { type: 'buffer' });
    const sheet = wb.Sheets[wb.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet, { defval: null }).slice(0, MAX_ROWS);
    if (!rows.length) return res.status(400).json({ message: 'Sheet is empty' });
    const upload = await Upload.create({
      user: req.user._id, fileName: req.file.originalname, fileSize: req.file.size,
      headers: Object.keys(rows[0]), rowCount: rows.length, rows,
    });
    res.status(201).json(upload);
  } catch (e) { next(e); }
};

exports.listUploads = async (req, res, next) => {
  try {
    res.json(await Upload.find({ user: req.user._id }).select('-rows').sort('-createdAt'));
  } catch (e) { next(e); }
};

exports.getUpload = async (req, res, next) => {
  try {
    const upload = await Upload.findOne({ _id: req.params.id, user: req.user._id });
    if (!upload) return res.status(404).json({ message: 'Upload not found' });
    res.json(upload);
  } catch (e) { next(e); }
};

exports.saveAnalysis = async (req, res, next) => {
  try {
    const { xAxis, yAxis, chartType } = req.body;
    const upload = await Upload.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $push: { analyses: { xAxis, yAxis, chartType } } },
      { new: true }
    ).select('-rows');
    if (!upload) return res.status(404).json({ message: 'Upload not found' });
    res.json(upload);
  } catch (e) { next(e); }
};

exports.deleteUpload = async (req, res, next) => {
  try {
    const deleted = await Upload.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!deleted) return res.status(404).json({ message: 'Upload not found' });
    res.json({ message: 'Deleted' });
  } catch (e) { next(e); }
};

// Optional AI summary (needs OPENAI_API_KEY and Node 18+)
exports.summarize = async (req, res, next) => {
  try {
    if (!process.env.OPENAI_API_KEY) return res.status(400).json({ message: 'OPENAI_API_KEY not configured' });
    const upload = await Upload.findOne({ _id: req.params.id, user: req.user._id });
    if (!upload) return res.status(404).json({ message: 'Upload not found' });
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a data analyst. Give a short summary with 3-5 key insights.' },
          { role: 'user', content: `Columns: ${upload.headers.join(', ')}\nRows: ${upload.rowCount}\nSample: ${JSON.stringify(upload.rows.slice(0, 40))}` },
        ],
      }),
    });
    const data = await r.json();
    if (!r.ok) return res.status(502).json({ message: data.error?.message || 'AI request failed' });
    upload.summary = data.choices[0].message.content;
    await upload.save();
    res.json({ summary: upload.summary });
  } catch (e) { next(e); }
};

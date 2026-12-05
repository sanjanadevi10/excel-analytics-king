const User = require('../models/User');
const Upload = require('../models/Upload');

exports.stats = async (req, res, next) => {
  try {
    const [users, uploads, agg] = await Promise.all([
      User.countDocuments(),
      Upload.countDocuments(),
      Upload.aggregate([{ $group: { _id: null, rows: { $sum: '$rowCount' }, bytes: { $sum: '$fileSize' } } }]),
    ]);
    res.json({ users, uploads, totalRows: agg[0]?.rows || 0, totalBytes: agg[0]?.bytes || 0 });
  } catch (e) { next(e); }
};

exports.listUsers = async (req, res, next) => {
  try {
    const users = await User.find().sort('-createdAt').lean();
    const counts = await Upload.aggregate([{ $group: { _id: '$user', n: { $sum: 1 } } }]);
    const map = Object.fromEntries(counts.map((c) => [String(c._id), c.n]));
    res.json(users.map((u) => ({ ...u, uploadCount: map[String(u._id)] || 0 })));
  } catch (e) { next(e); }
};

exports.toggleBlock = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.role === 'admin') return res.status(400).json({ message: 'Cannot block an admin' });
    user.isBlocked = !user.isBlocked;
    await user.save();
    res.json({ id: user._id, isBlocked: user.isBlocked });
  } catch (e) { next(e); }
};

exports.deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.role === 'admin') return res.status(400).json({ message: 'Cannot delete an admin' });
    await Upload.deleteMany({ user: user._id });
    await user.deleteOne();
    res.json({ message: 'User and their uploads deleted' });
  } catch (e) { next(e); }
};

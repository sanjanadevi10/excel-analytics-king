const mongoose = require('mongoose');

const analysisSchema = new mongoose.Schema(
  { xAxis: String, yAxis: String, chartType: String, createdAt: { type: Date, default: Date.now } },
  { _id: false }
);

const uploadSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    fileName: { type: String, required: true },
    fileSize: Number,
    headers: [String],
    rowCount: Number,
    rows: { type: [mongoose.Schema.Types.Mixed], default: [] },
    analyses: [analysisSchema],
    summary: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Upload', uploadSchema);

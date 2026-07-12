const mongoose = require("mongoose");

const MediaAssetSchema = new mongoose.Schema({
  filename: { type: String, required: true },
  url: { type: String, required: true, unique: true },
  mimeType: { type: String, required: true },
  sizeBytes: { type: Number, required: true },
  altText: { type: String, default: "" },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: false }
}, { timestamps: true });

module.exports = mongoose.model("MediaAsset", MediaAssetSchema);

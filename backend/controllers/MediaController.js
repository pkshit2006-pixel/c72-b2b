const MediaAsset = require("../models/MediaAsset");
const ActivityLog = require("../models/ActivityLog");

// GET all media assets
exports.getAllMedia = async (req, res, next) => {
  try {
    const media = await MediaAsset.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: media
    });
  } catch (err) {
    next(err);
  }
};

// POST Mock upload media asset
exports.uploadMedia = async (req, res, next) => {
  try {
    // In a real scenario, multer/AWS S3 would be used here.
    // For now, we simulate an upload by taking standard fields.
    const { filename, url, mimeType, sizeBytes, altText } = req.body;

    const media = await MediaAsset.create({
      filename: filename || "uploaded_file",
      url: url || `https://dummyimage.com/800x600/ccc/000&text=${encodeURIComponent(filename || 'Image')}`,
      mimeType: mimeType || "image/jpeg",
      sizeBytes: sizeBytes || 1024,
      altText: altText || "",
      uploadedBy: req.user ? req.user.id : null
    });

    if (req.user) {
      await ActivityLog.create({
        actionType: "SETTINGS_UPDATED", // Generic action for media
        entityName: `Media Uploaded: ${media.filename}`,
        userId: req.user.id
      });
    }

    res.status(201).json({
      success: true,
      message: "Media asset uploaded successfully",
      data: media
    });
  } catch (err) {
    next(err);
  }
};

// DELETE media asset
exports.deleteMedia = async (req, res, next) => {
  try {
    const media = await MediaAsset.findByIdAndDelete(req.params.id);
    if (!media) {
      return res.status(404).json({ success: false, message: "Media not found" });
    }

    res.json({
      success: true,
      message: "Media asset deleted"
    });
  } catch (err) {
    next(err);
  }
};

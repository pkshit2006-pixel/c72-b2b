const Notification = require("../models/Notification");

// Get all notifications for current user/admin
exports.getMyNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({ recipientId: req.user.id })
      .sort({ createdAt: -1 })
      .limit(50);
      
    res.json({ success: true, data: notifications });
  } catch (err) {
    next(err);
  }
};

// Get unread count
exports.getUnreadCount = async (req, res, next) => {
  try {
    const count = await Notification.countDocuments({ recipientId: req.user.id, readStatus: false });
    res.json({ success: true, data: count });
  } catch (err) {
    next(err);
  }
};

// Mark as read
exports.markAsRead = async (req, res, next) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, recipientId: req.user.id },
      { readStatus: true },
      { new: true }
    );
    if (!notification) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, data: notification });
  } catch (err) {
    next(err);
  }
};

// Mark all as read
exports.markAllAsRead = async (req, res, next) => {
  try {
    await Notification.updateMany({ recipientId: req.user.id, readStatus: false }, { readStatus: true });
    res.json({ success: true, message: "All notifications marked as read" });
  } catch (err) {
    next(err);
  }
};

// Delete notification
exports.deleteNotification = async (req, res, next) => {
  try {
    const notification = await Notification.findOneAndDelete({ _id: req.params.id, recipientId: req.user.id });
    if (!notification) return res.status(404).json({ success: false, message: "Not found" });
    res.json({ success: true, message: "Notification deleted" });
  } catch (err) {
    next(err);
  }
};

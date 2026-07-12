const Notification = require("../models/Notification");

/**
 * notificationService.js
 * Centralized service to create and manage in-app notifications.
 */

exports.createNotification = async (payload) => {
  try {
    const { recipientId, recipientType, title, message, type, priority, referenceObject, referenceModel } = payload;
    
    const notification = await Notification.create({
      recipientId,
      recipientType,
      title,
      message,
      type: type || "alert",
      priority: priority || "normal",
      referenceObject,
      referenceModel
    });

    // In a real scenario, we might trigger a Socket.io event here
    // e.g. io.to(recipientId).emit('new_notification', notification);

    return { success: true, data: notification };
  } catch (error) {
    console.error("[NotificationService] Error creating notification:", error);
    return { success: false, error: error.message };
  }
};

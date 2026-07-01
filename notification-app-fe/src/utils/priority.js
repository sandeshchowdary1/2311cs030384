export const getPriorityNotifications = (notifications, type, limit = 5) => {
  return notifications
    .filter((n) => n.Type === type)
    .slice(0, limit);
};

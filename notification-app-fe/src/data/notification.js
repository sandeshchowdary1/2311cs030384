import axios from 'axios';

const BASE_URL = 'http://4.224.186.213/evaluation-service/notifications';

export async function getNotifications(params = {}) {
  try {
    const response = await axios.get(BASE_URL, { params });
    return response.data.notifications;
  } catch (error) {
    console.error('Error fetching notifications:', error);
    throw error;
  }
}

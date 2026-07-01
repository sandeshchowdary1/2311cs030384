import { useEffect, useState } from 'react';
import { getNotifications } from '../api/notifications';

export const useNotifications = (type = null, limit = null, page = 1) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = {};
        if (type) params.notification_type = type;   // Event / Result / Placement
        if (limit) params.limit = limit;
        params.page = page;

        const data = await getNotifications(params);

        // Debug log to confirm data flow
        console.log(`Fetched ${type} notifications:`, data);

        setNotifications(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Error fetching notifications:', err);
        setError(err);
        setNotifications([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [type, limit, page]);

  return { notifications, loading, error };
};

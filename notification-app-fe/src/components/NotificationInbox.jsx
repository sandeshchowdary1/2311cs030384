import React from 'react';
import { useNotifications } from '../hooks/useNotifications';
import { Card, CardContent, Typography, CircularProgress, Grid } from '@mui/material';

const NotificationInbox = ({ type }) => {
  const { notifications, loading } = useNotifications(type);

  if (loading) return <CircularProgress />;

  if (!notifications || notifications.length === 0) {
    return <Typography sx={{ p: 2 }}>No notifications found for {type}</Typography>;
  }

  return (
    <Grid container spacing={2} sx={{ p: 2 }}>
      {notifications.map((n) => (
        <Grid item xs={12} sm={6} md={4} key={n.ID}>
          <Card variant="outlined" sx={{ bgcolor: '#fff', boxShadow: 2 }}>
            <CardContent>
              <Typography variant="h6" color="primary">{n.Type}</Typography>
              <Typography>{n.Message}</Typography>
              <Typography variant="caption" color="text.secondary">{n.Timestamp}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default NotificationInbox;

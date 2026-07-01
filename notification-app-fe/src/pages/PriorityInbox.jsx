import React from 'react';
import { useNotifications } from '../hooks/useNotifications';
import { getPriorityNotifications } from '../utils/priority';
import { Card, CardContent, Typography, CircularProgress, Grid } from '@mui/material';

const PriorityInbox = ({ type }) => {
  const { notifications, loading } = useNotifications(type);
  const priority = getPriorityNotifications(notifications, type, 5);

  if (loading) return <CircularProgress />;

  return (
    <Grid container spacing={2} sx={{ p: 2 }}>
      {priority.map((n) => (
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

export default PriorityInbox;

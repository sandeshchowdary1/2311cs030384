import React from 'react';
import NotificationInbox from './components/NotificationInbox';
import { Container, Tabs, Tab, Box, Typography } from '@mui/material';

function App() {
  const [tab, setTab] = React.useState(0);
  const types = ['Event', 'Result', 'Placement'];

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Tabs value={tab} onChange={(e, v) => setTab(v)} centered>
        {types.map((t) => (
          <Tab key={t} label={t} />
        ))}
      </Tabs>

      <Box sx={{ mt: 3 }}>
        <Typography variant="h5" sx={{ mb: 2, fontWeight: 'bold' }}>
          {types[tab]} Notifications
        </Typography>
        <NotificationInbox type={types[tab]} />
      </Box>
    </Container>
  );
}

export default App;

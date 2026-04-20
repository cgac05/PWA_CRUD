import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Box, AppBar, Toolbar, Typography, Tabs, Tab } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleTabChange = (event, newValue) => {
    navigate(newValue);
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh', width: '100vw' }}>
      <AppBar position="static">
        <Toolbar>
          <SchoolIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Gestión Académica
          </Typography>
        </Toolbar>
        <Tabs
          value={location.pathname === '/' ? false : location.pathname}
          onChange={handleTabChange}
          textColor="inherit"
          indicatorColor="secondary"
          variant="scrollable"
          scrollButtons="auto"
        >
          <Tab label="Inicio" value="/" />
          <Tab label="Institutos" value="/institutes" />
        </Tabs>
      </AppBar>
      <Box sx={{ flexGrow: 1, p: 3, overflow: 'auto', backgroundColor: 'background.default' }}>
        <Outlet />
      </Box>
    </Box>
  );
}

export default App;

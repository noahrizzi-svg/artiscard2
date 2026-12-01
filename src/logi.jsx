import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Tabs,
  Tab,
  Typography,
  TextField,
  Button,
  CssBaseline,
} from '@mui/material';

export default function AuthPage() {
  // Sostituisce la tua funzione mostraForm() gestendo la tab attiva tramite stato React
  const [tabIndex, setTabIndex] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    console.log('Login:', Object.fromEntries(data.entries()));
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    console.log('Registrazione:', Object.fromEntries(data.entries()));
  };

  return (
    <>
      <CssBaseline />
      {/* Sostituisce <div class="sfondo"> */}
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: '#f0f2f5',
          p: 2,
        }}
      >
        {/* Sostituisce <div class="card"> */}
        <Card sx={{ width: '100%', maxWidth: 420, borderRadius: 3, boxShadow: 4 }}>
          <CardContent sx={{ p: 4 }}>
            
            {/* Sostituisce <div class="tabs"> */}
            <Tabs
              value={tabIndex}
              onChange={handleTabChange}
              variant="fullWidth"
              sx={{ mb: 3 }}
            >
              <Tab label="Login" />
              <Tab label="Registrati" />
            </Tabs>

            {/* FORM LOGIN (visibile se tabIndex === 0) */}
            {tabIndex === 0 && (
              <Box component="form" onSubmit={handleLoginSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Typography variant="h5" component="h1" fontWeight="bold" textAlign="center">
                  Bentornato
                </Typography>

                <TextField
                  label="Username"
                  name="username"
                  variant="outlined"
                  fullWidth
                  required
                />

                <TextField
                  label="Password"
                  name="password"
                  type="password"
                  variant="outlined"
                  fullWidth
                  required
                />

                <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 1 }}>
                  Accedi
                </Button>
              </Box>
            )}

            {/* FORM REGISTRAZIONE (visibile se tabIndex === 1) */}
            {tabIndex === 1 && (
              <Box component="form" onSubmit={handleRegisterSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Typography variant="h5" component="h1" fontWeight="bold" textAlign="center">
                  Crea Account
                </Typography>

                <TextField
                  label="Username"
                  name="username"
                  variant="outlined"
                  fullWidth
                  required
                />

                <TextField
                  label="Email"
                  name="email"
                  type="email"
                  variant="outlined"
                  fullWidth
                  required
                />

                <TextField
                  label="Password"
                  name="password"
                  type="password"
                  variant="outlined"
                  fullWidth
                  required
                />

                <TextField
                  label="Conferma Password"
                  name="confirm_password"
                  type="password"
                  variant="outlined"
                  fullWidth
                  required
                />

                <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 1 }}>
                  Registrati
                </Button>
              </Box>
            )}

          </CardContent>
        </Card>
      </Box>
    </>
  );
}

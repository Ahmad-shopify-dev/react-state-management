import React, { useContext, useState } from 'react';
import {
    ThemeProvider,
    createTheme,
    CssBaseline,
    Box,
    AppBar,
    Toolbar,
    Typography,
    Button,
    IconButton, 
    Grid,
    Card,
    CardContent
} from '@mui/material';
import { LightMode, DarkMode, Logout } from '@mui/icons-material';
import { UserContext } from '../contexts/UserContext';

export default function Dashboard() {
    const [darkMode, setDarkMode] = useState(false);

    const { user, setUser } = useContext(UserContext);

    const theme = createTheme({
        palette: {
            mode: user?.theme,
            primary: {
                main: '#6366f1', 
            },
        },
    });

    const handleSignOut = () => {
        if(user.isLoggedIn) {
            setUser({
                ...user,
                isLoggedIn: false,
                payload: {
                    name: "",
                    email: ""
                }
            })
        };
    };

    const darkModeHandler = () => {
        const darkModeTracker = !darkMode;
        setDarkMode(darkModeTracker);
        setUser({
            ...user,
            theme: darkModeTracker ? 'dark' : 'light'
        })
    }

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />

            <Box sx={{ flexGrow: 1, minHeight: '100vh' }}>
                <AppBar position="static" elevation={1}>
                    <Toolbar>
                        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
                            My Dashboard
                        </Typography>
                        <IconButton color="inherit" onClick={darkModeHandler} sx={{ mr: 2 }}>
                            {darkMode ? <LightMode /> : <DarkMode />}
                        </IconButton>
                        <Box sx={{ display: "flex", gap: "10px", flexDirection: "row", alignItems: "center" }}>
                            <Typography variant='body1' as="div">
                                {
                                    user?.isLoggedIn ? user.payload.name : ''
                                }
                            </Typography>
                            <Button
                                color="inherit"
                                variant="outlined"
                                startIcon={<Logout />}
                                onClick={handleSignOut}
                            >
                                Sign Out
                            </Button>
                        </Box>
                    </Toolbar>
                </AppBar>

                <Box sx={{ p: 4 }}>
                    <Typography variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
                        Welcome, Developer!
                    </Typography>

                    <Grid container spacing={3}>

                        <Grid xs={12} sm={4}>
                            <Card>
                                <CardContent>
                                    <Typography color="text.secondary" variant="subtitle2">Total Users</Typography>
                                    <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1 }}>1,250</Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid xs={12} sm={4}>
                            <Card>
                                <CardContent>
                                    <Typography color="text.secondary" variant="subtitle2">System Status</Typography>
                                    <Typography variant="h4" color="success.main" sx={{ fontWeight: 'bold', mt: 1 }}>Active</Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                        <Grid xs={12} sm={4}>
                            <Card>
                                <CardContent>
                                    <Typography color="text.secondary" variant="subtitle2">Future Work</Typography>
                                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                        Yahan aap apna mazeed kaam ya routes daal sakte hain.
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>

                    </Grid>
                </Box>

            </Box>
        </ThemeProvider>
    );
}
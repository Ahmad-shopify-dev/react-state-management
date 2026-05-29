import React, { useContext, useState } from 'react';
import {
    Box,
    Button,
    TextField,
    Typography,
    Container,
    Paper
} from '@mui/material';
import { UserContext } from '../contexts/UserContext';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const { user, setUser } = useContext(UserContext);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (email && password) {
            const username = email.split("@")[0];
            setUser({
                ...user,
                isLoggedIn: true,
                payload: {
                    name: username,
                    email: email
                }
            });
        } else {
            alert("Please fill all fields");
        }
    };

    return (
        <Container component="main" maxWidth="xs">
            <Box sx={{
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>

                <Paper elevation={3} sx={{ p: 4, width: '100%', borderRadius: 2 }}>

                    <Typography variant="h5" component="h1" align="center" sx={{ fontWeight: 'bold', mb: 3 }}>
                        Sign In
                    </Typography>

                    <form onSubmit={handleSubmit}>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            label="Email Address"
                            type="email"
                            autoComplete="email"
                            autoFocus
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            label="Password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            color="primary"
                            sx={{ mt: 3, mb: 1, py: 1.5, fontWeight: 'bold' }}
                        >
                            Log In
                        </Button>
                    </form>

                </Paper>
            </Box>
        </Container>
    );
}
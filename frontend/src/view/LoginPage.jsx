import { useLoginViewModel } from "../viewmodel/useLoginViewModel";

import {
    Container,
    Paper,
    Typography,
    TextField,
    Button,
    Stack,
    Alert,
    Box
} from "@mui/material";
import AppHeader from "./components/AppHeader";
import React from "react";

export default function LoginPage() {
    const vm = useLoginViewModel();

    return (
        <>
            <AppHeader />
            <Container maxWidth="sm" sx={{ mt: 10 }}>
                <Paper
                    elevation={6}
                    sx={{
                        p: 4,
                        borderRadius: 3,
                        backdropFilter: "blur(10px)"
                    }}
                >
                    <Stack spacing={3}>

                        {/* TITLE */}
                        <Typography variant="h4" textAlign="center" fontWeight="bold">
                            Logowanie
                        </Typography>

                        {/* ERROR */}
                        {vm.error && (
                            <Alert severity="error">
                                {vm.error}
                            </Alert>
                        )}

                        {/* FORM */}
                        <Box component="form" onSubmit={vm.handleLogin}>
                            <Stack spacing={2}>

                                <TextField
                                    label="Email"
                                    type="email"
                                    fullWidth
                                    value={vm.email}
                                    onChange={(e) => vm.setEmail(e.target.value)}
                                />

                                <TextField
                                    label="Hasło"
                                    type="password"
                                    fullWidth
                                    value={vm.password}
                                    onChange={(e) => vm.setPassword(e.target.value)}
                                />

                                <Button
                                    type="submit"
                                    variant="contained"
                                    fullWidth
                                    disabled={vm.loading}
                                    size="large"
                                >
                                    {vm.loading ? "Logowanie..." : "Zaloguj"}
                                </Button>

                            </Stack>
                        </Box>

                        {/* LOGOUT */}
                        {vm.isAuthenticated && (
                            <Button
                                variant="outlined"
                                color="error"
                                fullWidth
                                onClick={vm.handleLogout}
                            >
                                Wyloguj
                            </Button>
                        )}

                    </Stack>
                </Paper>
            </Container>
        </>
    );
}
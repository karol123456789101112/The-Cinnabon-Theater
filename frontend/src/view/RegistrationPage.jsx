import React, { useState } from "react";
import { useAppUserViewModel } from "../viewmodel/useAppUserViewModel";
import ReCAPTCHA from "react-google-recaptcha";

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

export default function RegistrationPage() {
    const vm = useAppUserViewModel();
    const [recaptchaToken, setRecaptchaToken] = useState("");

    return (
        <>
            <AppHeader />
            <Container maxWidth="sm" sx={{ mt: 8, mb: 8 }}>
                <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>

                    <Stack spacing={3}>

                        {/* TITLE */}
                        <Typography variant="h4" textAlign="center" fontWeight="bold">
                            Rejestracja
                        </Typography>

                        {/* ERROR */}
                        {vm.error && (
                            <Alert severity="error">
                                {vm.error}
                            </Alert>
                        )}

                        {/* FORM */}
                        <Stack spacing={2}>

                            <TextField
                                label="Imię"
                                fullWidth
                                value={vm.form.firstName}
                                onChange={e => vm.updateField("firstName", e.target.value)}
                            />

                            <TextField
                                label="Nazwisko"
                                fullWidth
                                value={vm.form.lastName}
                                onChange={e => vm.updateField("lastName", e.target.value)}
                            />

                            <TextField
                                label="Email"
                                fullWidth
                                type="email"
                                value={vm.form.email}
                                onChange={e => vm.updateField("email", e.target.value)}
                            />

                            <TextField
                                label="Telefon"
                                fullWidth
                                value={vm.form.telephone}
                                onChange={e => vm.updateField("telephone", e.target.value)}
                            />

                            <TextField
                                label="Hasło"
                                type="password"
                                fullWidth
                                value={vm.form.password}
                                onChange={e => vm.updateField("password", e.target.value)}
                            />

                            <TextField
                                label="Potwierdź hasło"
                                type="password"
                                fullWidth
                                value={vm.form.confirmPassword}
                                onChange={e => vm.updateField("confirmPassword", e.target.value)}
                            />

                            {/* CAPTCHA */}
                            <Box sx={{ display: "flex", justifyContent: "center", mt: 1 }}>
                                <ReCAPTCHA
                                    sitekey="6LcNEfksAAAAALRBy0oP3vWUAXnKWMzqVHQgJE4q"
                                    onChange={(token) => setRecaptchaToken(token || "")}
                                />
                            </Box>

                            {/* BUTTON */}
                            <Button
                                variant="contained"
                                size="large"
                                fullWidth
                                onClick={() => vm.submit(recaptchaToken)}
                                disabled={vm.loading}
                            >
                                {vm.loading ? "Rejestrowanie..." : "Zarejestruj się"}
                            </Button>

                            {/* LOADING / INFO */}
                            {vm.loading && (
                                <Alert severity="info">
                                    Tworzenie konta...
                                </Alert>
                            )}

                        </Stack>

                    </Stack>

                </Paper>
            </Container>
        </>
    );
}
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
import {useTranslation} from "react-i18next";
import { Link } from "react-router-dom";

export default function LoginPage() {
    const vm = useLoginViewModel();
    const { t } = useTranslation();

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
                            {t("auth.loginTitle")}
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
                                    label={t("auth.password")}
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
                                    {vm.loading ? t("auth.loggingIn") : t("auth.login")}
                                </Button>

                                <Typography
                                    variant="body2"
                                    textAlign="center"
                                    color="text.secondary"
                                >
                                    {t("auth.noAccount")}{" "}
                                    <Typography
                                        component={Link}
                                        to="/register"
                                        sx={{
                                            textDecoration: "none",
                                            fontWeight: "bold",
                                            color: "primary.main"
                                        }}
                                    >
                                        {t("auth.signUpHere")}
                                    </Typography>
                                </Typography>

                            </Stack>
                        </Box>
                    </Stack>
                </Paper>
            </Container>
        </>
    );
}
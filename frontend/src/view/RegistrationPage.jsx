import React, { useState } from "react";
import ReCAPTCHA from "react-google-recaptcha";

import { useAppUserViewModel } from "../viewmodel/useAppUserViewModel";
import AppHeader from "./components/AppHeader";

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

import { useTranslation } from "react-i18next";

export default function RegistrationPage() {
    const vm = useAppUserViewModel();
    const { t } = useTranslation();

    const [recaptchaToken, setRecaptchaToken] = useState("");

    return (
        <>
            <AppHeader />

            <Container maxWidth="sm" sx={{ mt: 8, mb: 8 }}>
                <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>
                    <Stack spacing={3}>

                        <Typography variant="h4" textAlign="center" fontWeight="bold">
                            {t("auth.registerTitle")}
                        </Typography>

                        {vm.error && (
                            <Alert severity="error">
                                {vm.error}
                            </Alert>
                        )}

                        <Stack spacing={2}>

                            <TextField
                                label={t("auth.firstName")}
                                value={vm.form.firstName}
                                onChange={(e) =>
                                    vm.handleChange("firstName", e.target.value)
                                }
                                error={!!vm.errors.firstName}
                                helperText={vm.errors.firstName}
                                fullWidth
                            />

                            <TextField
                                label={t("auth.lastName")}
                                value={vm.form.lastName}
                                onChange={(e) =>
                                    vm.handleChange("lastName", e.target.value)
                                }
                                error={!!vm.errors.lastName}
                                helperText={vm.errors.lastName}
                                fullWidth
                            />

                            <TextField
                                label={t("auth.email")}
                                value={vm.form.email}
                                onChange={(e) =>
                                    vm.handleChange("email", e.target.value)
                                }
                                error={!!vm.errors.email}
                                helperText={vm.errors.email}
                                fullWidth
                            />

                            <TextField
                                label={t("auth.phone")}
                                value={vm.form.telephone}
                                onChange={(e) =>
                                    vm.handleChange("telephone", e.target.value)
                                }
                                error={!!vm.errors.telephone}
                                helperText={vm.errors.telephone}
                                fullWidth
                            />

                            <TextField
                                label={t("auth.password")}
                                type="password"
                                value={vm.form.password}
                                onChange={(e) =>
                                    vm.handleChange("password", e.target.value)
                                }
                                error={!!vm.errors.password}
                                helperText={vm.errors.password}
                                fullWidth
                            />

                            <TextField
                                label={t("auth.confirmPassword")}
                                type="password"
                                value={vm.form.confirmPassword}
                                onChange={(e) =>
                                    vm.handleChange("confirmPassword", e.target.value)
                                }
                                error={!!vm.errors.confirmPassword}
                                helperText={vm.errors.confirmPassword}
                                fullWidth
                            />

                            <Box sx={{ display: "flex", justifyContent: "center" }}>
                                <ReCAPTCHA
                                    sitekey="6LcNEfksAAAAALRBy0oP3vWUAXnKWMzqVHQgJE4q"
                                    onChange={(token) =>
                                        setRecaptchaToken(token || "")
                                    }
                                />
                            </Box>

                            {vm.errors.recaptcha && (
                                <Alert severity="error">
                                    {vm.errors.recaptcha}
                                </Alert>
                            )}

                            <Button
                                variant="contained"
                                size="large"
                                fullWidth
                                onClick={() => vm.handleSubmit(recaptchaToken)}
                                disabled={vm.loading}
                            >
                                {vm.loading
                                    ? t("auth.registering")
                                    : t("auth.register")}
                            </Button>

                            {vm.loading && (
                                <Alert severity="info">
                                    {t("auth.creatingAccount")}
                                </Alert>
                            )}

                        </Stack>
                    </Stack>
                </Paper>
            </Container>
        </>
    );
}
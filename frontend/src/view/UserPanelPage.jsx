import React from "react";
import { useAppUserViewModel } from "../viewmodel/useAppUserViewModel";
import AppHeader from "./components/AppHeader";
import { useTranslation } from "react-i18next";

import {
    Container,
    Paper,
    Typography,
    Stack,
    Box,
    Button,
    Divider,
    Alert,
    TextField
} from "@mui/material";

export default function UserPanelPage() {
    const vm = useAppUserViewModel();
    const { t } = useTranslation();

    return (
        <>
            <AppHeader />

            <Container maxWidth="md" sx={{ py: 4 }}>

                <Stack spacing={3}>

                    {/* HEADER */}
                    <Typography variant="h4" fontWeight="bold">
                        {t("userPanel.title")}
                    </Typography>

                    {/* ERROR / LOADING */}
                    {vm.error && (
                        <Alert severity="error">
                            {vm.error}
                        </Alert>
                    )}

                    {vm.loading && (
                        <Alert severity="info">
                            {t("common.loading")}
                        </Alert>
                    )}

                    {/* TICKETS */}
                    <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            {t("userPanel.yourTickets")}
                        </Typography>

                        <Stack spacing={2}>
                            {vm.allTickets.map(ticket => (
                                <Paper
                                    key={ticket.id}
                                    variant="outlined"
                                    sx={{ p: 2 }}
                                >
                                    <Stack spacing={1}>

                                        <Typography fontWeight="bold">
                                            {ticket.movieName}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary">
                                            {t("ticket.data")}: {ticket.startTime.replace("T", " ")}
                                        </Typography>

                                        <Typography variant="body2">
                                            {t("ticket.row")}: {ticket.row} | {t("ticket.seat")}: {ticket.seatNumber} | {t("ticket.room")}: {ticket.roomNumber}
                                        </Typography>

                                        <Typography variant="body2">
                                            {t("ticket.price")}: {ticket.price} zł | {t("ticket.duration")}: {ticket.duration} min
                                        </Typography>

                                        <Typography variant="caption" color="text.secondary">
                                            {ticket.userEmail}
                                        </Typography>

                                        <Divider sx={{ my: 1 }} />

                                        <Stack direction="row" spacing={1}>

                                            {ticket.reserved && (
                                                <Button
                                                    variant="outlined"
                                                    color="error"
                                                    onClick={() => vm.handleTicketRefund(ticket.id)}
                                                >
                                                    {t("ticket.refund")}
                                                </Button>
                                            )}

                                            <Button
                                                variant="contained"
                                                onClick={() => vm.handleTicketPdf(ticket.id)}
                                            >
                                                {t("ticket.downloadPdf")}
                                            </Button>

                                        </Stack>

                                    </Stack>
                                </Paper>
                            ))}
                        </Stack>
                    </Paper>

                    {/* EDIT PROFILE */}
                    <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
                        <Stack spacing={2}>

                            <Typography variant="h6">
                                {t("userPanel.profile")}
                            </Typography>

                            {!vm.showEditForm ? (
                                <Button variant="contained" onClick={vm.startEditing}>
                                    {t("userPanel.edit")}
                                </Button>
                            ) : (
                                <Stack spacing={2}>

                                    <TextField
                                        label={t("form.firstName")}
                                        value={vm.form.firstName}
                                        onChange={e =>
                                            vm.updateField("firstName", e.target.value)
                                        }
                                    />

                                    <TextField
                                        label={t("form.lastName")}
                                        value={vm.form.lastName}
                                        onChange={e =>
                                            vm.updateField("lastName", e.target.value)
                                        }
                                    />

                                    <TextField
                                        label={t("form.email")}
                                        value={vm.form.email}
                                        onChange={e =>
                                            vm.updateField("email", e.target.value)
                                        }
                                    />

                                    <TextField
                                        label={t("form.phone")}
                                        value={vm.form.telephone}
                                        onChange={e =>
                                            vm.updateField("telephone", e.target.value)
                                        }
                                    />

                                    <TextField
                                        label={t("form.password")}
                                        type="password"
                                        value={vm.form.password}
                                        onChange={e =>
                                            vm.updateField("password", e.target.value)
                                        }
                                    />

                                    <TextField
                                        label={t("form.confirmPassword")}
                                        type="password"
                                        value={vm.form.confirmPassword}
                                        onChange={e =>
                                            vm.updateField("confirmPassword", e.target.value)
                                        }
                                    />

                                    <Stack direction="row" spacing={2}>
                                        <Button
                                            variant="contained"
                                            onClick={vm.submitEdit}
                                        >
                                            {t("userPanel.save")}
                                        </Button>

                                        <Button
                                            variant="outlined"
                                            color="error"
                                            onClick={vm.cancelEditing}
                                        >
                                            {t("userPanel.cancel")}
                                        </Button>
                                    </Stack>

                                </Stack>
                            )}

                        </Stack>
                    </Paper>

                </Stack>
            </Container>
        </>
    );
}
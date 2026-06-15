import React from "react";
import { useAppUserViewModel } from "../viewmodel/useAppUserViewModel";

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
import AppHeader from "./components/AppHeader";

export default function UserPanelPage() {
    const vm = useAppUserViewModel();

    return (
        <>
            <AppHeader />
            <Container maxWidth="md" sx={{ py: 4 }}>

                <Stack spacing={3}>

                    {/* HEADER */}
                    <Typography variant="h4" fontWeight="bold">
                        Panel użytkownika
                    </Typography>

                    {/* ERROR / LOADING */}
                    {vm.error && <Alert severity="error">{vm.error}</Alert>}
                    {vm.loading && <Alert severity="info">Loading...</Alert>}

                    {/* TICKETS */}
                    <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Twoje bilety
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
                                            Data: {ticket.startTime.replace("T", " ")}
                                        </Typography>

                                        <Typography variant="body2">
                                            Rząd: {ticket.row} | Miejsce: {ticket.seatNumber} | Sala: {ticket.roomNumber}
                                        </Typography>

                                        <Typography variant="body2">
                                            Cena: {ticket.price} zł | Czas trwania: {ticket.duration} min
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
                                                    Refund
                                                </Button>
                                            )}

                                            <Button
                                                variant="contained"
                                                onClick={() => vm.handleTicketPdf(ticket.id)}
                                            >
                                                Download PDF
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
                                Profil użytkownika
                            </Typography>

                            {!vm.showEditForm ? (
                                <Button variant="contained" onClick={vm.startEditing}>
                                    Edytuj dane
                                </Button>
                            ) : (
                                <Stack spacing={2}>

                                    <TextField
                                        label="Imię"
                                        value={vm.form.firstName}
                                        onChange={e =>
                                            vm.updateField("firstName", e.target.value)
                                        }
                                    />

                                    <TextField
                                        label="Nazwisko"
                                        value={vm.form.lastName}
                                        onChange={e =>
                                            vm.updateField("lastName", e.target.value)
                                        }
                                    />

                                    <TextField
                                        label="Email"
                                        value={vm.form.email}
                                        onChange={e =>
                                            vm.updateField("email", e.target.value)
                                        }
                                    />

                                    <TextField
                                        label="Telefon"
                                        value={vm.form.telephone}
                                        onChange={e =>
                                            vm.updateField("telephone", e.target.value)
                                        }
                                    />

                                    <TextField
                                        label="Hasło"
                                        type="password"
                                        value={vm.form.password}
                                        onChange={e =>
                                            vm.updateField("password", e.target.value)
                                        }
                                    />

                                    <TextField
                                        label="Potwierdź hasło"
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
                                            Save
                                        </Button>

                                        <Button
                                            variant="outlined"
                                            color="error"
                                            onClick={vm.cancelEditing}
                                        >
                                            Cancel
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
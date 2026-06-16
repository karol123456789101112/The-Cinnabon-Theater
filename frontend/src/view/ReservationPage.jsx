import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useReservationViewModel } from "../viewmodel/useReservationViewModel";

import {
    Container,
    Paper,
    Typography,
    Stack,
    Box,
    Button,
    Chip,
    Divider,
    Alert
} from "@mui/material";

import AppHeader from "./components/AppHeader";
import { useTranslation } from "react-i18next";

export default function ReservationPage() {
    const vm = useReservationViewModel();
    const { id: movieScreeningId } = useParams();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const [selectedSeat, setSelectedSeat] = useState(null);

    const groupedSeats = vm.reservationInfo?.seats.reduce((acc, seat) => {
        if (!acc[seat.row]) acc[seat.row] = [];
        acc[seat.row].push(seat);
        return acc;
    }, {});

    const handleSeatClick = (seat) => {
        if (seat.reserved) return;

        setSelectedSeat(prev =>
            prev?.id === seat.id ? null : seat
        );
    };

    const handlePayment = () => {
        navigate("/payment", {
            state: {
                seat: selectedSeat,
                movieScreeningId
            }
        });
    };

    return (
        <>
            <AppHeader />

            <Container maxWidth="md" sx={{ py: 4 }}>

                <Stack spacing={3}>

                    {/* MOVIE INFO */}
                    <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
                        <Stack spacing={1}>

                            <Typography variant="h5" fontWeight="bold">
                                {vm.reservationInfo?.movieTitle}
                            </Typography>

                            <Typography color="text.secondary">
                                {vm.reservationInfo?.genres.map(g => t(`genres.${g}`)).join(", ")}
                            </Typography>

                            <Divider />

                            <Stack direction="row" spacing={1} flexWrap="wrap">
                                <Chip label={`${t("reservation.date")}: ${vm.reservationInfo?.date}`} />
                                <Chip label={`${t("reservation.time")}: ${vm.reservationInfo?.startTime}`} />
                                <Chip label={`${t("reservation.room")}: ${vm.reservationInfo?.roomNumber}`} />
                                <Chip
                                    label={`${t("reservation.price")}: ${vm.reservationInfo?.price} zł`}
                                    color="primary"
                                />
                            </Stack>

                        </Stack>
                    </Paper>

                    {/* SEATS */}
                    <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>

                        <Stack spacing={2}>

                            <Typography variant="h6" textAlign="center">
                                {t("reservation.chooseSeat")}
                            </Typography>

                            {Object.entries(groupedSeats || {}).map(([row, seats]) => (
                                <Box
                                    key={row}
                                    sx={{
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: 1
                                    }}
                                >
                                    {/* ROW LABEL */}
                                    <Typography sx={{ width: 30, fontWeight: "bold" }}>
                                        {row}
                                    </Typography>

                                    {/* SEATS */}
                                    <Box sx={{ display: "flex", gap: 1 }}>
                                        {seats
                                            .sort((a, b) => a.number - b.number)
                                            .map((seat) => {
                                                const isSelected = selectedSeat?.id === seat.id;

                                                return (
                                                    <Button
                                                        key={seat.id}
                                                        onClick={() => handleSeatClick(seat)}
                                                        disabled={seat.reserved}
                                                        variant={isSelected ? "contained" : "outlined"}
                                                        color={
                                                            seat.reserved
                                                                ? "inherit"
                                                                : isSelected
                                                                    ? "primary"
                                                                    : "success"
                                                        }
                                                        sx={{
                                                            minWidth: 40,
                                                            height: 40,
                                                            borderRadius: 1
                                                        }}
                                                    >
                                                        {seat.number}
                                                    </Button>
                                                );
                                            })}
                                    </Box>
                                </Box>
                            ))}

                        </Stack>
                    </Paper>

                    {/* SELECTED SEAT */}
                    {selectedSeat && (
                        <Alert
                            severity="info"
                            action={
                                <Button variant="contained" onClick={handlePayment}>
                                    {t("reservation.payment")}
                                </Button>
                            }
                        >
                            {t("reservation.selectedSeat")}:{" "}
                            {t("reservation.row")} {selectedSeat.row},{" "}
                            {t("reservation.seat")} {selectedSeat.number}
                        </Alert>
                    )}

                </Stack>
            </Container>
        </>
    );
}
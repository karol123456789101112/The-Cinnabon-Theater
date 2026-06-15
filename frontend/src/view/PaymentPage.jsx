import { useLocation, useNavigate } from "react-router-dom";
import { usePaymentViewModel } from "../viewmodel/usePaymentViewModel";
import { useScreeningReservationViewModel } from "../viewmodel/useScreeningReservationViewModel";
import AppHeader from "./components/AppHeader";

import {
    Container,
    Paper,
    Typography,
    Stack,
    Chip,
    Button,
    Alert,
    Divider
} from "@mui/material";

export default function PaymentPage() {
    const location = useLocation();
    const navigate = useNavigate();

    const { seat, movieScreeningId } = location.state || {};

    const vm = usePaymentViewModel();
    const resVM = useScreeningReservationViewModel(movieScreeningId);

    if (!seat || !movieScreeningId) {
        return (
            <>
                <AppHeader />
                <Container maxWidth="sm" sx={{ mt: 6 }}>
                    <Alert severity="error">
                        Błąd: brak danych rezerwacji
                    </Alert>

                    <Button
                        sx={{ mt: 2 }}
                        variant="contained"
                        onClick={() => navigate(-1)}
                    >
                        Wróć
                    </Button>
                </Container>
            </>
        );
    }

    const onPay = async () => {
        const ok = await vm.pay({
            seatId: seat.id,
            movieScreeningId
        });

        if (ok) {
            setTimeout(() => navigate("/"), 2000);
        }
    };

    if (vm.success) {
        return (
            <>
                <AppHeader />
                <Container maxWidth="sm" sx={{ mt: 6 }}>
                    <Alert severity="success">
                        Płatność zakończona — bilet został utworzony 🎬
                    </Alert>

                    <Button
                        sx={{ mt: 2 }}
                        variant="contained"
                        onClick={() => navigate("/")}
                    >
                        Wróć na stronę główną
                    </Button>
                </Container>
            </>
        );
    }

    return (
        <>
            <AppHeader />

            <Container maxWidth="sm" sx={{ mt: 6, mb: 6 }}>
                <Paper elevation={6} sx={{ p: 4, borderRadius: 3 }}>

                    <Stack spacing={3}>

                        {/* TITLE */}
                        <Typography variant="h4" fontWeight="bold" textAlign="center">
                            Płatność
                        </Typography>

                        <Divider />

                        {/* MOVIE INFO */}
                        <Stack spacing={1}>

                            <Typography variant="h6">
                                {resVM.reservationInfo?.movieTitle}
                            </Typography>

                            <Stack direction="row" spacing={1} flexWrap="wrap">
                                <Chip label={`Data: ${resVM.reservationInfo?.date}`} />
                                <Chip label={`Godzina: ${resVM.reservationInfo?.startTime}`} />
                                <Chip label={`Sala: ${resVM.reservationInfo?.roomNumber}`} />
                            </Stack>

                        </Stack>

                        <Divider />

                        {/* SEAT INFO */}
                        <Stack spacing={1}>
                            <Typography>
                                Miejsce: <b>{seat.row}{seat.number}</b>
                            </Typography>

                            <Typography>
                                Czas trwania: {resVM.reservationInfo?.duration} min
                            </Typography>

                            <Typography variant="h6" color="primary">
                                Cena: {resVM.reservationInfo?.price} zł
                            </Typography>
                        </Stack>

                        <Divider />

                        {/* PAY BUTTON */}
                        <Button
                            variant="contained"
                            size="large"
                            fullWidth
                            onClick={onPay}
                            disabled={vm.loading}
                        >
                            {vm.loading ? "Przetwarzanie..." : "Zapłać"}
                        </Button>

                    </Stack>

                </Paper>
            </Container>
        </>
    );
}
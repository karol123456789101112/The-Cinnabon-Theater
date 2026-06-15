import { Link } from "react-router-dom";
import { useMovieScreeningViewModel } from "../viewmodel/useMovieScreeningViewModel";
import { useAuth } from "../security/authContext";
import AppHeader from "./components/AppHeader";

import {
    Container,
    Paper,
    Stack,
    Typography,
    Chip,
    Box,
    AppBar,
    Toolbar,
    Button
} from "@mui/material";

export default function MovieScreeningsPage() {
    const vm = useMovieScreeningViewModel();
    const { isAuthenticated, userRole, firstName, logout } = useAuth();

    return (
        <>
            <AppHeader />

            {/* CONTENT */}
            <Container maxWidth="md" sx={{ py: 4 }}>
                <Stack spacing={4}>
                    {vm.movieScreenings.map(day => (
                        <Paper key={day.date} elevation={3} sx={{ p: 3 }}>
                            <Typography variant="h5" gutterBottom>
                                {day.date}
                            </Typography>

                            <Stack spacing={3}>
                                {day.movies.map(movie => (
                                    <Paper
                                        key={movie.movieId}
                                        variant="outlined"
                                        sx={{ p: 2 }}
                                    >
                                        <Stack spacing={1}>
                                            <Typography variant="h6">
                                                {movie.title}
                                            </Typography>

                                            <Typography variant="body2" color="text.secondary">
                                                Gatunki: {movie.genres?.join(", ")}
                                            </Typography>

                                            <Typography variant="body2" color="text.secondary">
                                                Długość: {movie.duration} minutes
                                            </Typography>

                                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mt: 1 }}>
                                                {movie.screenings.map(screening => {
                                                    const sameTimeCount =
                                                        movie.screenings.filter(
                                                            s => s.time === screening.time
                                                        ).length;

                                                    return (
                                                        <Chip
                                                            key={screening.screeningId}
                                                            component={Link}
                                                            to={`/screenings/${screening.screeningId}`}
                                                            clickable
                                                            label={
                                                                `${screening.time.slice(0, 5)}${
                                                                    sameTimeCount > 1
                                                                        ? ` (Sala ${screening.roomNumber})`
                                                                        : ""
                                                                }`
                                                            }
                                                            color="primary"
                                                            variant="outlined"
                                                        />
                                                    );
                                                })}
                                            </Box>
                                        </Stack>
                                    </Paper>
                                ))}
                            </Stack>
                        </Paper>
                    ))}
                </Stack>
            </Container>
        </>
    );
}
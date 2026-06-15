import React from "react";

import {
    Paper,
    Typography,
    Stack,
    Box,
    Button,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Divider,
    Chip
} from "@mui/material";

export default function MovieScreeningList({
           screenings,
           movies,
           screeningRooms,

           editingMovieScreeningId,
           editMovieScreeningForm,

           onDelete,
           onStartEditing,
           onCancelEditing,
           onSubmit,
           onUpdateField,
       }) {
    return (
        <Paper elevation={4} sx={{ p: 3 }}>

            <Typography variant="h6" gutterBottom>
                Movie Screenings
            </Typography>

            <Stack spacing={2}>

                {screenings.map((screening) => {
                    const isEditing =
                        editingMovieScreeningId === screening.id;

                    return (
                        <Paper
                            key={screening.id}
                            variant="outlined"
                            sx={{ p: 2 }}
                        >
                            <Stack spacing={2}>

                                {/* TOP ROW */}
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Box>
                                        <Typography fontWeight="bold">
                                            #{screening.id}
                                        </Typography>

                                        <Typography variant="body2">
                                            {screening.startTime.replace("T", " ")}
                                        </Typography>
                                    </Box>

                                    <Stack direction="row" spacing={1}>
                                        <Button
                                            color="error"
                                            onClick={() => onDelete(screening.id)}
                                        >
                                            Usuń
                                        </Button>

                                        <Button
                                            variant="contained"
                                            onClick={() =>
                                                onStartEditing(screening)
                                            }
                                        >
                                            Edytuj
                                        </Button>
                                    </Stack>
                                </Stack>

                                {/* EDIT MODE */}
                                {isEditing && (
                                    <>
                                        <Divider />

                                        <Stack spacing={2}>

                                            <TextField
                                                label="Price"
                                                type="number"
                                                value={editMovieScreeningForm.price}
                                                onChange={(e) =>
                                                    onUpdateField(
                                                        "price",
                                                        e.target.value
                                                    )
                                                }
                                                fullWidth
                                            />

                                            <TextField
                                                label="Start time"
                                                type="datetime-local"
                                                value={
                                                    editMovieScreeningForm.startTime
                                                }
                                                onChange={(e) =>
                                                    onUpdateField(
                                                        "startTime",
                                                        e.target.value
                                                    )
                                                }
                                                InputLabelProps={{
                                                    shrink: true,
                                                }}
                                                fullWidth
                                            />

                                            <FormControl fullWidth>
                                                <InputLabel>Movie</InputLabel>
                                                <Select
                                                    value={
                                                        editMovieScreeningForm.movieId ?? ""
                                                    }
                                                    label="Movie"
                                                    onChange={(e) =>
                                                        onUpdateField(
                                                            "movieId",
                                                            Number(e.target.value)
                                                        )
                                                    }
                                                >
                                                    {movies.map((m) => (
                                                        <MenuItem
                                                            key={m.id}
                                                            value={m.id}
                                                        >
                                                            {m.name}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>

                                            <FormControl fullWidth>
                                                <InputLabel>Room</InputLabel>
                                                <Select
                                                    value={
                                                        editMovieScreeningForm.screeningRoomId ??
                                                        ""
                                                    }
                                                    label="Room"
                                                    onChange={(e) =>
                                                        onUpdateField(
                                                            "screeningRoomId",
                                                            Number(e.target.value)
                                                        )
                                                    }
                                                >
                                                    {screeningRooms.map((sr) => (
                                                        <MenuItem
                                                            key={sr.id}
                                                            value={sr.id}
                                                        >
                                                            Sala {sr.roomNumber}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>

                                            {/* ACTIONS */}
                                            <Stack direction="row" spacing={1}>
                                                <Button
                                                    variant="contained"
                                                    onClick={onSubmit}
                                                >
                                                    Zapisz
                                                </Button>

                                                <Button
                                                    color="error"
                                                    variant="outlined"
                                                    onClick={onCancelEditing}
                                                >
                                                    Anuluj
                                                </Button>
                                            </Stack>

                                        </Stack>
                                    </>
                                )}

                            </Stack>
                        </Paper>
                    );
                })}

            </Stack>
        </Paper>
    );
}
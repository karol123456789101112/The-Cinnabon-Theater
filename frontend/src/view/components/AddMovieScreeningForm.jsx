import React from "react";

import {
    Paper,
    Typography,
    Stack,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem
} from "@mui/material";

export default function AddMovieScreeningForm({
          form,
          movies,
          screeningRooms,
          onChange,
          onSubmit,
      }) {
    return (
        <Paper elevation={4} sx={{ p: 3 }}>

            <Typography variant="h6" gutterBottom>
                Add screening
            </Typography>

            <Stack spacing={2}>

                {/* PRICE */}
                <TextField
                    label="Price"
                    type="number"
                    value={form.price}
                    onChange={(e) =>
                        onChange("price", e.target.value)
                    }
                    fullWidth
                />

                {/* START TIME */}
                <TextField
                    label="Start time"
                    type="datetime-local"
                    value={form.startTime}
                    onChange={(e) =>
                        onChange("startTime", e.target.value)
                    }
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                />

                {/* MOVIE SELECT */}
                <FormControl fullWidth>
                    <InputLabel>Movie</InputLabel>

                    <Select
                        value={form.movieId ?? ""}
                        label="Movie"
                        onChange={(e) =>
                            onChange("movieId", Number(e.target.value))
                        }
                    >
                        <MenuItem value="">
                            Wybierz film
                        </MenuItem>

                        {movies.map((m) => (
                            <MenuItem key={m.id} value={m.id}>
                                {m.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                {/* ROOM SELECT */}
                <FormControl fullWidth>
                    <InputLabel>Screening room</InputLabel>

                    <Select
                        value={form.screeningRoomId ?? ""}
                        label="Screening room"
                        onChange={(e) =>
                            onChange(
                                "screeningRoomId",
                                Number(e.target.value)
                            )
                        }
                    >
                        <MenuItem value="">
                            Wybierz salę
                        </MenuItem>

                        {screeningRooms.map((sr) => (
                            <MenuItem key={sr.id} value={sr.id}>
                                Sala {sr.roomNumber}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                {/* SUBMIT */}
                <Button
                    variant="contained"
                    size="large"
                    onClick={onSubmit}
                >
                    Add screening
                </Button>

            </Stack>

        </Paper>
    );
}
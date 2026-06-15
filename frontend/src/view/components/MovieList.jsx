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
    OutlinedInput,
    Chip,
    Divider
} from "@mui/material";

export default function MovieList({
          movies,
          genres,

          editingMovieId,
          editMovieForm,

          onDelete,
          onStartEditing,
          onCancelEditing,
          onSubmit,

          onUpdateField,
      }) {
    return (
        <Paper elevation={4} sx={{ p: 3 }}>

            <Typography variant="h6" gutterBottom>
                Movies
            </Typography>

            <Stack spacing={2}>

                {movies.map(movie => {
                    const isEditing = editingMovieId === movie.id;

                    return (
                        <Paper
                            key={movie.id}
                            variant="outlined"
                            sx={{ p: 2 }}
                        >
                            <Stack spacing={2}>

                                {/* HEADER */}
                                <Stack
                                    direction="row"
                                    justifyContent="space-between"
                                    alignItems="center"
                                >
                                    <Box>
                                        <Typography fontWeight="bold">
                                            {movie.name}
                                        </Typography>

                                        <Typography variant="body2">
                                            {movie.duration} min
                                        </Typography>
                                    </Box>

                                    <Stack direction="row" spacing={1}>
                                        <Button
                                            color="error"
                                            onClick={() => onDelete(movie.id)}
                                        >
                                            Usuń
                                        </Button>

                                        <Button
                                            variant="contained"
                                            onClick={() =>
                                                onStartEditing(movie)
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
                                                label="Name"
                                                value={editMovieForm.name}
                                                onChange={(e) =>
                                                    onUpdateField(
                                                        "name",
                                                        e.target.value
                                                    )
                                                }
                                                fullWidth
                                            />

                                            <TextField
                                                label="Duration"
                                                type="number"
                                                value={
                                                    editMovieForm.duration
                                                }
                                                onChange={(e) =>
                                                    onUpdateField(
                                                        "duration",
                                                        e.target.value
                                                    )
                                                }
                                                fullWidth
                                            />

                                            {/* GENRES MULTI SELECT */}
                                            <FormControl fullWidth>
                                                <InputLabel>Genres</InputLabel>

                                                <Select
                                                    multiple
                                                    value={
                                                        editMovieForm.genreIds
                                                    }
                                                    onChange={(e) =>
                                                        onUpdateField(
                                                            "genreIds",
                                                            e.target.value
                                                        )
                                                    }
                                                    input={
                                                        <OutlinedInput label="Genres" />
                                                    }
                                                    renderValue={(selected) => (
                                                        <Box
                                                            sx={{
                                                                display: "flex",
                                                                flexWrap: "wrap",
                                                                gap: 0.5,
                                                            }}
                                                        >
                                                            {selected.map(
                                                                (value) => {
                                                                    const genre =
                                                                        genres.find(
                                                                            (g) =>
                                                                                g.id ===
                                                                                value
                                                                        );

                                                                    return (
                                                                        <Chip
                                                                            key={
                                                                                value
                                                                            }
                                                                            label={
                                                                                genre?.name
                                                                            }
                                                                            size="small"
                                                                        />
                                                                    );
                                                                }
                                                            )}
                                                        </Box>
                                                    )}
                                                >
                                                    {genres.map((genre) => (
                                                        <MenuItem
                                                            key={genre.id}
                                                            value={genre.id}
                                                        >
                                                            {genre.name}
                                                        </MenuItem>
                                                    ))}
                                                </Select>
                                            </FormControl>

                                            {/* ACTIONS */}
                                            <Stack
                                                direction="row"
                                                spacing={1}
                                            >
                                                <Button
                                                    variant="contained"
                                                    onClick={onSubmit}
                                                >
                                                    Zapisz
                                                </Button>

                                                <Button
                                                    color="error"
                                                    variant="outlined"
                                                    onClick={
                                                        onCancelEditing
                                                    }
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
import React from "react";
import { useTranslation } from "react-i18next";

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
    const { t } = useTranslation();

    return (
        <Paper elevation={4} sx={{ p: 3 }}>

            <Typography variant="h6" gutterBottom>
                {t("movies.title")}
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
                                            {movie.duration} {t("movies.minutes")}
                                        </Typography>
                                    </Box>

                                    <Stack direction="row" spacing={1}>
                                        <Button
                                            color="error"
                                            onClick={() => onDelete(movie.id)}
                                        >
                                            {t("movies.delete")}
                                        </Button>

                                        <Button
                                            variant="contained"
                                            onClick={() =>
                                                onStartEditing(movie)
                                            }
                                        >
                                            {t("movies.edit")}
                                        </Button>
                                    </Stack>
                                </Stack>

                                {/* EDIT MODE */}
                                {isEditing && (
                                    <>
                                        <Divider />

                                        <Stack spacing={2}>

                                            <TextField
                                                label={t("movies.name")}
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
                                                label={t("movies.duration")}
                                                type="number"
                                                value={editMovieForm.duration}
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
                                                <InputLabel>
                                                    {t("movies.genres")}
                                                </InputLabel>

                                                <Select
                                                    multiple
                                                    value={editMovieForm.genreIds}
                                                    onChange={(e) =>
                                                        onUpdateField(
                                                            "genreIds",
                                                            e.target.value
                                                        )
                                                    }
                                                    input={
                                                        <OutlinedInput
                                                            label={t("movies.genres")}
                                                        />
                                                    }
                                                    renderValue={(selected) => (
                                                        <Box sx={{
                                                            display: "flex",
                                                            flexWrap: "wrap",
                                                            gap: 0.5
                                                        }}>
                                                            {selected.map((value) => {
                                                                const genre =
                                                                    genres.find(
                                                                        (g) => g.id === value
                                                                    );

                                                                return (
                                                                    <Chip
                                                                        key={value}
                                                                        label={t('genres.' + genre?.name)}
                                                                        size="small"
                                                                    />
                                                                );
                                                            })}
                                                        </Box>
                                                    )}
                                                >
                                                    {genres.map((genre) => (
                                                        <MenuItem
                                                            key={genre.id}
                                                            value={genre.id}
                                                        >
                                                            {t('genres.' + genre.name)}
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
                                                    {t("movies.save")}
                                                </Button>

                                                <Button
                                                    color="error"
                                                    variant="outlined"
                                                    onClick={onCancelEditing}
                                                >
                                                    {t("movies.cancel")}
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
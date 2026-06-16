import React from "react";
import { useTranslation } from "react-i18next";

import {
    Paper,
    Typography,
    Stack,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    OutlinedInput,
    Box,
    Chip
} from "@mui/material";

export default function AddMovieForm({
                                         form,
                                         genres,
                                         onChange,
                                         onSubmit
                                     }) {
    const { t } = useTranslation();

    return (
        <Paper elevation={4} sx={{ p: 3 }}>

            <Typography variant="h6" gutterBottom>
                {t("movie.addTitle")}
            </Typography>

            <Stack spacing={2}>

                {/* NAME */}
                <TextField
                    label={t("movie.name")}
                    value={form.name}
                    onChange={(e) =>
                        onChange("name", e.target.value)
                    }
                    fullWidth
                />

                {/* DURATION */}
                <TextField
                    label={t("movie.duration")}
                    type="number"
                    value={form.duration}
                    onChange={(e) =>
                        onChange("duration", e.target.value)
                    }
                    fullWidth
                />

                {/* GENRES */}
                <FormControl fullWidth>
                    <InputLabel>{t("movie.genres")}</InputLabel>

                    <Select
                        multiple
                        value={form.genreIds}
                        onChange={(e) => {
                            const values = e.target.value;
                            onChange("genreIds", values);
                        }}
                        input={<OutlinedInput label={t("movie.genres")} />}
                        renderValue={(selected) => (
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                {selected.map((value) => {
                                    const genre = genres.find(g => g.id === value);
                                    return (
                                        <Chip
                                            key={value}
                                            label={t('genres.' + genre?.name) || value}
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

                {/* SUBMIT */}
                <Button
                    variant="contained"
                    size="large"
                    onClick={onSubmit}
                >
                    {t("movie.add")}
                </Button>

            </Stack>

        </Paper>
    );
}
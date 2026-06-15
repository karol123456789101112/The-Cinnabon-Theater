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
    return (
        <Paper elevation={4} sx={{ p: 3 }}>

            <Typography variant="h6" gutterBottom>
                Add movie
            </Typography>

            <Stack spacing={2}>

                {/* NAME */}
                <TextField
                    label="Movie name"
                    value={form.name}
                    onChange={(e) =>
                        onChange("name", e.target.value)
                    }
                    fullWidth
                />

                {/* DURATION */}
                <TextField
                    label="Duration (minutes)"
                    type="number"
                    value={form.duration}
                    onChange={(e) =>
                        onChange("duration", e.target.value)
                    }
                    fullWidth
                />

                {/* GENRES */}
                <FormControl fullWidth>
                    <InputLabel>Genres</InputLabel>

                    <Select
                        multiple
                        value={form.genreIds}
                        onChange={(e) => {
                            const values = e.target.value;
                            onChange("genreIds", values);
                        }}
                        input={<OutlinedInput label="Genres" />}
                        renderValue={(selected) => (
                            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                {selected.map((value) => {
                                    const genre = genres.find(g => g.id === value);
                                    return (
                                        <Chip
                                            key={value}
                                            label={genre?.name || value}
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
                                {genre.name}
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
                    Add movie
                </Button>

            </Stack>

        </Paper>
    );
}
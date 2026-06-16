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
    MenuItem
} from "@mui/material";

export default function AddMovieScreeningForm({
                                                  form,
                                                  movies,
                                                  screeningRooms,
                                                  onChange,
                                                  onSubmit,
                                              }) {
    const { t } = useTranslation();

    return (
        <Paper elevation={4} sx={{ p: 3 }}>

            <Typography variant="h6" gutterBottom>
                {t("screening.addTitle")}
            </Typography>

            <Stack spacing={2}>

                {/* PRICE */}
                <TextField
                    label={t("screening.price")}
                    type="number"
                    value={form.price}
                    onChange={(e) =>
                        onChange("price", e.target.value)
                    }
                    fullWidth
                />

                {/* START TIME */}
                <TextField
                    label={t("screening.startTime")}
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
                    <InputLabel>{t("screening.movie")}</InputLabel>

                    <Select
                        value={form.movieId ?? ""}
                        label={t("screening.movie")}
                        onChange={(e) =>
                            onChange("movieId", Number(e.target.value))
                        }
                    >
                        <MenuItem value="">
                            {t("screening.selectMovie")}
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
                    <InputLabel>{t("screening.room")}</InputLabel>

                    <Select
                        value={form.screeningRoomId ?? ""}
                        label={t("screening.room")}
                        onChange={(e) =>
                            onChange(
                                "screeningRoomId",
                                Number(e.target.value)
                            )
                        }
                    >
                        <MenuItem value="">
                            {t("screening.selectRoom")}
                        </MenuItem>

                        {screeningRooms.map((sr) => (
                            <MenuItem key={sr.id} value={sr.id}>
                                {t("screening.room")} {sr.roomNumber}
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
                    {t("screening.add")}
                </Button>

            </Stack>

        </Paper>
    );
}
import React from "react";
import { useTranslation } from "react-i18next";

import {
    Paper,
    Typography,
    Stack,
    Box,
    Button,
    Chip
} from "@mui/material";

export default function TicketList({
                                       tickets,
                                       onCancel,
                                   }) {
    const { t } = useTranslation();

    return (
        <Paper elevation={4} sx={{ p: 3 }}>

            <Typography variant="h6" gutterBottom>
                {t("tickets.title")}
            </Typography>

            <Stack spacing={2}>

                {tickets.map(ticket => (
                    <Paper
                        key={ticket.id}
                        variant="outlined"
                        sx={{ p: 2 }}
                    >
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                        >

                            {/* LEFT */}
                            <Box>
                                <Typography fontWeight="bold">
                                    {t("tickets.ticket")} #{ticket.id}
                                </Typography>

                                <Typography variant="body2">
                                    {t("tickets.userId")}: {ticket.userId}
                                </Typography>

                                <Stack direction="row" spacing={1} mt={1}>
                                    <Chip
                                        label={`${ticket.price} zł`}
                                        color="success"
                                        size="small"
                                    />
                                </Stack>
                            </Box>

                            {/* RIGHT */}
                            <Button
                                variant="outlined"
                                color="error"
                                onClick={() => onCancel(ticket.id)}
                            >
                                {t("tickets.cancel")}
                            </Button>

                        </Stack>
                    </Paper>
                ))}

            </Stack>

        </Paper>
    );
}
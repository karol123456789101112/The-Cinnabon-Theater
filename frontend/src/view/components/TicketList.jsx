import React from "react";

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
    return (
        <Paper elevation={4} sx={{ p: 3 }}>

            <Typography variant="h6" gutterBottom>
                Tickets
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
                                    Ticket #{ticket.id}
                                </Typography>

                                <Typography variant="body2">
                                    User ID: {ticket.userId}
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
                                Cancel
                            </Button>

                        </Stack>
                    </Paper>
                ))}

            </Stack>

        </Paper>
    );
}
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

export default function UserList({ users, onDeleteUser, onToggleRole }) {
    const { t } = useTranslation();

    return (
        <Paper elevation={4} sx={{ p: 3 }}>

            <Typography variant="h6" gutterBottom>
                {t("users.title")}
            </Typography>

            <Stack spacing={2}>

                {users.map(user => (
                    <Paper
                        key={user.id}
                        variant="outlined"
                        sx={{ p: 2 }}
                    >
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                        >

                            {/* LEFT SIDE */}
                            <Box>
                                <Typography fontWeight="bold">
                                    {user.firstName} {user.lastName}
                                </Typography>

                                <Typography variant="body2" color="text.secondary">
                                    {user.email}
                                </Typography>

                                <Stack direction="row" spacing={1} mt={1}>
                                    <Chip
                                        label={`${t("users.id")}: ${user.id}`}
                                        size="small"
                                    />

                                    <Chip
                                        label={user.role}
                                        size="small"
                                        color={
                                            user.role === "admin"
                                                ? "primary"
                                                : "default"
                                        }
                                    />
                                </Stack>
                            </Box>

                            {/* RIGHT SIDE */}
                            <Stack direction="row" spacing={1}>
                                <Button
                                    variant="outlined"
                                    color="error"
                                    onClick={() => onDeleteUser(user.id)}
                                >
                                    {t("users.delete")}
                                </Button>

                                <Button
                                    variant="contained"
                                    onClick={() => onToggleRole(user.id)}
                                >
                                    {t("users.changeRole")}
                                </Button>
                            </Stack>

                        </Stack>
                    </Paper>
                ))}

            </Stack>

        </Paper>
    );
}
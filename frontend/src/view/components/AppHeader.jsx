import { AppBar, Toolbar, Typography, Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { useAuth } from "../../security/authContext";

export default function AppHeader() {
    const { isAuthenticated, userRole, firstName, logout } = useAuth();

    return (
        <AppBar position="sticky">
            <Toolbar>

                <Typography
                    component={Link}
                    to="/"
                    variant="h6"
                    sx={{
                        flexGrow: 1,
                        textDecoration: "none",
                        color: "inherit",
                        fontWeight: "bold"
                    }}
                >
                    The Cinnabon Theater
                </Typography>

                <Stack direction="row" spacing={1} alignItems="center">

                    {isAuthenticated ? (
                        <>
                            <Typography variant="body2" sx={{ mr: 1 }}>
                                {firstName}
                            </Typography>

                            <Button
                                color="inherit"
                                component={Link}
                                to="/profile"
                            >
                                Profile
                            </Button>

                            {userRole === "admin" && (
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to="/admin"
                                >
                                    Admin
                                </Button>
                            )}

                            <Button
                                color="inherit"
                                onClick={logout}
                            >
                                Logout
                            </Button>
                        </>
                    ) : (
                        <Button
                            color="inherit"
                            component={Link}
                            to="/login"
                        >
                            Login
                        </Button>
                    )}

                </Stack>

            </Toolbar>
        </AppBar>
    );
}
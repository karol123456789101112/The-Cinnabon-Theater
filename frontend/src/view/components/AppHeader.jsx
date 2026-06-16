import { AppBar, Toolbar, Typography, Button, Stack } from "@mui/material";
import { Link } from "react-router-dom";
import { useAuth } from "../../security/authContext";
import { useTranslation } from "react-i18next";

export default function AppHeader() {
    const { isAuthenticated, userRole, logout } = useAuth();
    const { t, i18n } = useTranslation();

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
                    {t("app.name")}
                </Typography>

                <Stack direction="row" spacing={1} alignItems="center">

                    {isAuthenticated ? (
                        <>
                            <Button
                                color="inherit"
                                component={Link}
                                to="/userPanel"
                            >
                                {t("header.profile")}
                            </Button>

                            {userRole === "ROLE_ADMIN" && (
                                <Button
                                    color="inherit"
                                    component={Link}
                                    to="/adminPanel"
                                >
                                    {t("header.admin")}
                                </Button>
                            )}

                            <Button
                                color="inherit"
                                onClick={logout}
                            >
                                {t("header.logout")}
                            </Button>
                        </>
                    ) : (
                        <Button
                            color="inherit"
                            component={Link}
                            to="/login"
                        >
                            {t("header.login")}
                        </Button>
                    )}

                    <Button
                        color="inherit"
                        onClick={() => i18n.changeLanguage("pl")}
                    >
                        PL
                    </Button>

                    <Button
                        color="inherit"
                        onClick={() => i18n.changeLanguage("en")}
                    >
                        EN
                    </Button>

                </Stack>
            </Toolbar>
        </AppBar>
    );
}

import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";
import ThemeModeToggle from "../components/common/ThemeModeToggle";

function PublicLayout() {
  const navigate = useNavigate();

  const navItems = ["Home", "About", "Clinics", "Doctors"];

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography
            variant="h6"
            sx={{ flexGrow: 1, fontWeight: 700 }}
          >
            MediCare
          </Typography>

          {navItems.map((item) => (
            <Button
              key={item}
              color="inherit"
              onClick={() => navigate(item === "Home" ? "/" : `/${item.toLowerCase()}`)}
            >
              {item}
            </Button>
          ))}

          <Button
            variant="outlined"
            color="inherit"
            sx={{ ml: 2 }}
            onClick={() => navigate("/login")}
          >
            Login
          </Button>
          <ThemeModeToggle />
        </Toolbar>
      </AppBar>

      <Box component="main">
        <Outlet />
      </Box>
    </>
  );
}

export default PublicLayout;

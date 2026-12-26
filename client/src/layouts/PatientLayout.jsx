
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  IconButton,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import RoleChip from "../components/common/RoleChip";
import ThemeModeToggle from "../components/common/ThemeModeToggle";
import { roleThemeVariables } from "../theme/roleTheme";

const drawerWidth = 240;

function PatientLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: "Dashboard", path: "/patient" },
    { label: "Book Appointment", path: "/patient/book-appointment" },
    { label: "My Appointments", path: "/patient/appointments" },
    { label: "Medical Records", path: "/patient/medical-records" },
    { label: "Prescriptions", path: "/patient/prescriptions" },
    { label: "Bills & Payments", path: "/patient/payments" },
    { label: "Profile", path: "/patient/profile" },
  ];

  return (
    <Box sx={(theme) => ({
      display: "flex",
      minHeight: "100vh",
      ...roleThemeVariables(theme, "PATIENT"),
    })}>
      {/* Top navigation */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "primary.main",
          color: "primary.contrastText",
        }}
      >
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            MediCare | Patient Portal
          </Typography>

          <RoleChip role="PATIENT" />
          <ThemeModeToggle />
          <IconButton color="inherit">
            <NotificationsIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Toolbar />

        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.label}
              selected={location.pathname === item.path}
              onClick={() => navigate(item.path)}
            >
              <ListItemText primary={item.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>

      {/* Main content */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}

export default PatientLayout;

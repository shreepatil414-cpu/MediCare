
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
  Button,
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import RoleChip from "../components/common/RoleChip";
import ThemeModeToggle from "../components/common/ThemeModeToggle";
import { roleThemeVariables } from "../theme/roleTheme";

const drawerWidth = 250;

function ClinicAdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: "Dashboard", path: "/clinic-admin" },
    { label: "Appointments", path: "/clinic-admin/appointments" },
    { label: "Doctors", path: "/clinic-admin/doctors" },
    { label: "Patients", path: "/clinic-admin/patients" },
    { label: "Departments", path: "/clinic-admin/departments" },
    { label: "Services", path: "/clinic-admin/services" },
    { label: "Staff", path: "/clinic-admin/staff" },
    { label: "Schedules", path: "/clinic-admin/schedules" },
    { label: "Billing", path: "/clinic-admin/billing" },
    { label: "Analytics", path: "/clinic-admin/analytics" },
    { label: "Settings", path: "/clinic-admin/settings" },
  ];

  return (
    <Box sx={(theme) => ({
      display: "flex",
      minHeight: "100vh",
      ...roleThemeVariables(theme, "CLINIC_ADMIN"),
    })}>

      {/* Top navigation bar */}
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
            MediCare | Clinic Admin
          </Typography>

          <Button color="inherit">
            Select Clinic
          </Button>

          <RoleChip role="CLINIC_ADMIN" />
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

export default ClinicAdminLayout;

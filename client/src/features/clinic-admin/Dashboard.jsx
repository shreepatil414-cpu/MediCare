
import { Typography, Paper } from "@mui/material";

function Dashboard() {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Clinic Admin Dashboard
      </Typography>

      <Typography color="text.secondary">
        Welcome to your clinic management panel.
      </Typography>
    </Paper>
  );
}

export default Dashboard;

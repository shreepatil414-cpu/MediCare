
import { Typography, Paper } from "@mui/material";

function Dashboard() {
  return (
    <Paper sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        Super Admin Dashboard
      </Typography>

      <Typography color="text.secondary">
        Welcome to the MediCare administration panel.
      </Typography>
    </Paper>
  );
}

export default Dashboard;


import { Box, Grid, Paper, Typography } from "@mui/material";

function Dashboard() {
  const cards = [
    { title: "Upcoming Appointments", value: 0 },
    { title: "Completed Appointments", value: 0 },
    { title: "Pending Payments", value: 0 },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Patient Dashboard
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Welcome to your MediCare patient portal.
      </Typography>

      <Grid container spacing={2}>
        {cards.map((card) => (
          <Grid key={card.title} size={{ xs: 12, md: 4 }}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6">
                {card.title}
              </Typography>

              <Typography variant="h4" color="primary">
                {card.value}
              </Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Dashboard;

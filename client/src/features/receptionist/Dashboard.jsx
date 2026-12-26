
import { Box, Grid, Paper, Typography } from "@mui/material";

function Dashboard() {
  const cards = [
    { title: "Today's Arrivals", value: 0 },
    { title: "Waiting Patients", value: 0 },
    { title: "No-Shows", value: 0 },
  ];

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Receptionist Dashboard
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

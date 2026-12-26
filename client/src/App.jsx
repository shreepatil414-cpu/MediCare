import { Box, Typography, Button } from "@mui/material";

function App() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 2,
        backgroundColor: "background.default",
      }}
    >
      <Typography variant="h3" color="primary">
        MediCare
      </Typography>

      <Typography variant="h6">
        Healthcare Management System
      </Typography>

      <Button variant="contained">
        Get Started
      </Button>
    </Box>
  );
}

export default App;
import { Box, Typography, Button } from "@mui/material";
import ApiStatus from "./components/common/ApiStatus";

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
      <ApiStatus />
    </Box>
  );
}

export default App;
import { useEffect, useState } from "react";
import { Alert, Box, CircularProgress, Typography } from "@mui/material";
import api from "../../services/api";

function ApiStatus() {
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const checkBackend = async () => {
      try {
        const response = await api.get("/health");
        setStatus(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to connect to backend"
        );
      } finally {
        setLoading(false);
      }
    };

    checkBackend();
  }, []);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Backend Connection Status
      </Typography>

      {loading && <CircularProgress />}

      {status && (
        <Alert severity="success">
          {status.message || "Backend connected successfully"}
        </Alert>
      )}

      {error && <Alert severity="error">{error}</Alert>}
    </Box>
  );
}

export default ApiStatus;
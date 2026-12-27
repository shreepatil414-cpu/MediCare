
import app from "./app.js";
import { env } from "./config/env.js";

app.listen(env.PORT, () => {
  console.log(`MediCare server running on port ${env.PORT}`);
  console.log(`Environment: ${env.NODE_ENV}`);
});

import app from "../app.js";
import userRoutes from "../routes/user.routes.js";

app.use("/api/v1/users", userRoutes);
import express from "express";

import connectDB from "./src/config/db.js";

import cafeRoutes from "./src/routes/CafeRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";

const app = express();

connectDB();
app.use(express.json());

app.use("/api", cafeRoutes);
app.use("/api", userRoutes);

const PORT = 6000;

app.listen(PORT, () => {
  console.log("Сервер успешно запущен на порту: " + PORT);
});
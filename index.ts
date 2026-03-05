import express from "express";
import connectDB from "./src/db";
import mlRoutes from "./src/routes/mercadoLibre.routes";
import storeRoutes from "./src/routes/store.routes";

const app = express();
const port = process.env.PORT ?? 3001;

app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({ working: true, envLoaded: port != 3001 });
});

app.use("/", mlRoutes);

app.use("/api", storeRoutes);

connectDB();
app.listen(port, () => {
  console.log(`Servidor corriendo el el puerto: ${port}`);
});

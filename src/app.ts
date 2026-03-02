import express from "express";
import postRoutes from "./routes/postRoute";
import storeRoutes from "./routes/storeRoute";

const app = express();
const PORT = 3000;

app.use(express.json());

// checkpoint 1
app.use("/api/v1", postRoutes);

// checkpoint 2
app.use("/api/v1/store", storeRoutes);

app.listen(PORT, () => {
    console.log(`Server is running`)
});
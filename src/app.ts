import express from "express";
import postRoutes from "./routes/postRoute";

const app = express();
const PORT = 3000;

app.use("/api/v1", postRoutes);

app.listen(PORT, () => {
    console.log(`Server is running`)
});
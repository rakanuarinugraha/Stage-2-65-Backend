import express from "express";
import userRoutes from "./routes/user";

const app = express();
app.use(express.json());

app.use("/api/v1/userposts", userRoutes);

app.listen(process.env.PORT, () => {
    console.log(`server is running`);
});
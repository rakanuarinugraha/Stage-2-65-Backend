import express from "express";
import storeRoutes from "./routes/store";

const app = express();
app.use(express.json());

app.use("/api/v1/store", storeRoutes);

app.listen(process.env.PORT, () => {
    console.log(`server is running`);
});
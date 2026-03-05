import express from "express";
import usersRoutes from "./routes/users";
import productsRoutes from "./routes/products";
import ordersRoutes from "./routes/orders";

const app = express();
app.use(express.json());

app.use("/api/v1/store", usersRoutes);
app.use("/api/v1/store", productsRoutes);
app.use("/api/v1/store", ordersRoutes);

app.listen(process.env.PORT, () => {
    console.log(`server is running`);
});
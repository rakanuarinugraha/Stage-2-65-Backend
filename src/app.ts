import express from "express";
import users from "./routes/users";
import products from "./routes/products";
import orders from "./routes/orders";
import suppliers from "./routes/suppliers";

const app = express();
app.use(express.json());

app.use("/api/v1/store", users);
app.use("/api/v1/store", products);
app.use("/api/v1/store", orders);
app.use("/api/v1/store", suppliers);

app.listen(process.env.PORT, () => {
    console.log(`server is running`);
});
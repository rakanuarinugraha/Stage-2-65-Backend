import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { errorHandler } from "./middlewares/errorHandler";
import users from "./routes/users";
import products from "./routes/products";
import orders from "./routes/orders";
import suppliers from "./routes/suppliers";
import auth from "./routes/auth";


const app = express();
app.use(express.json());

app.use("/store", auth);
app.use("/store", users);
app.use("/store", products);
app.use("/store", orders);
app.use("/store", suppliers);

app.use(errorHandler);

app.listen(process.env.PORT, () => {
    console.log(`server is running`);
});
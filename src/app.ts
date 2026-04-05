import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";
import cookieParser from "cookie-parser";
import { errorHandler } from "./middlewares/errorHandler";
import users from "./routes/users";
import products from "./routes/products";
import orders from "./routes/orders";
import suppliers from "./routes/suppliers";
import auth from "./routes/auth";

const app = express();

app.use(cors({
    origin: ["http://localhost:3000", "http://localhost:5173"],
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true // izinkan cookies
}));

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: { status: "error", message: "Terlalu banyak request, coba lagi nanti" }
});

app.use(limiter);
app.use(express.json());
app.use(cookieParser());

app.use("/store", auth);
app.use("/store", users);
app.use("/store", products);
app.use("/store", orders);
app.use("/store", suppliers);

app.use(errorHandler);

app.listen(process.env.PORT, () => {
    console.log(`server is running`);
});
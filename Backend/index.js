import express from "express";
import dotenv from "dotenv";
import ConnectDb from "./config/db.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import authRouter from "./routes/authRoute.js";
import categoryRouter from "./routes/categoryRute.js"
import productRouter from "./routes/productRoute.js"
import orderRouter from "./routes/orderRoute.js"
import dashboardRouter from "./routes/dashboardRoute.js"

const app = express();
dotenv.config();

const port = process.env.PORT || 8000;

// middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

// API
app.use("/api/auth", authRouter)
app.use("/api/category", categoryRouter)
app.use("/api/product", productRouter)
app.use("/api/orders", orderRouter)
app.use("/api/dashboard", dashboardRouter)

app.get("/", (req, res) => {
  res.send("Hello from the server");
});

app.listen(port, () => {
  ConnectDb();
  console.log(`Server Running on PORT ${port}`);
});

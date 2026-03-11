const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/dbConnection");

const authRoutes = require("./routes/authenticationRoutes");
const userRoutes = require("./routes/userProfileRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");

const app = express();
app.use(cors());
app.use(express.json());
connectDB();

app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);
app.use("/api/products",productRoutes);
app.use("/api/orders",orderRoutes);
app.use("/api/analytics",analyticsRoutes);

app.get("/",(req,res)=>{
  res.send("Ecommerce Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT,()=>{
  console.log(`Server running on port ${PORT}`);
});
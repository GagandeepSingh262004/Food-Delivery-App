const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const app = express();
const connection = require("./config/connection");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const corsOptions = require("./config/corsOptions");
const port = process.env.PORT || 5000;
app.use(cors(corsOptions));
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.listen(port, () => {
  console.log(`Server Running at ${port}`);
});

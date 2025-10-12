require("dotenv").config();
const express = require("express");
const { connectToDatabase } = require("./connection");
const userRotuer = require("./routes/user");
const postRouter = require("./routes/post");
const commentRouter = require("./routes/comment");
const cors = require("cors");
const checkAuth = require("./middleware/checkAuth");

// database connection
connectToDatabase(process.env.MONGODB_URI);

const app = express();
app.use(express.json({ limit: "20mb" }));

//  i have deployed my backend and frontend on render and this i have allowed to access my api from render url
app.use(
  cors({
    origin: ["http://localhost:5173", "https://blogapp-front-end.onrender.com"],
    credentials: true,
  })
);

app.use("/user", userRotuer);
app.use("/posts", checkAuth, postRouter);
app.use("/comment", commentRouter);

app.listen(8080);

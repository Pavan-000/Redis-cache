require("dotenv").config();
const express = require("express");
const { connectDB } = require("./infrastructure/db")
const feedroutes = require("./routes/feedRoutes")

const app = express();
app.use(express.json());

app.use("/feeds", feedroutes);

connectDB();

app.listen(3000, () => {
    console.log("Server Running at PORT : 3000");
});

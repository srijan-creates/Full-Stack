const express = require("express");
const app = express();
app.use(express.json());

const dotenv = require("dotenv");
dotenv.config();

const cors = require("cors");
const connectDb = require("./config/dbConnect");
const cloudinaryConfig = require("./config/cloudinaryConfig");
const userRoutes = require("./route/userRoutes");
const blogRoutes = require("./route/blogRoutes");
app.use(cors());


//api versioning in express
app.use("/api/v1/", userRoutes);
app.use("/api/v1/", blogRoutes);

app.get("/", (req, res)=> {
    return res.status(200).json({"message": "Connect Successfully"});
})
app.listen(4000, () => {
    console.log("server started");
    connectDb();
    cloudinaryConfig();
});
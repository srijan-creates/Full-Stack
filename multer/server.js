const express = require("express");
const app = express();
require("dotenv").config();
const multer = require("multer");
const upload = multer({dest: "upload"});
const PORT = process.env.PORT;


app.get("/", (req, res) => {
    return res.status(200).json({
        message: "Connect Successfully",
    });
})



app.post("/imageUpload", upload.single("image"), (req, res)=> {
    console.log(req.body);
    console.log(req.file);
    return res.status(200).json({
        message: "Image uploaded successfully",
        file: req.file,
    })
})


app.listen(PORT, () => {
    console.log(`Server started ${PORT}`);
});



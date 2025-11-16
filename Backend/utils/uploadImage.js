const cloudinary = require('cloudinary').v2


async function uploadImage(imagePath) {
    try {
        const result = await cloudinary.uploader.upload(imagePath, {folder: "blog app"},);
        // console.log("result", result);
        return result;
    } catch (error) {
        console.log("Error upload image", error);
    }
}


module.exports = { uploadImage }
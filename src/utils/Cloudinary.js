import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'

cloudinary.config({
    secure: true,
    cloud_name: dhyhu77rw,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

export let uploadToCloudinary = async (localFilePath) => {
    
    if(!localFilePath) return "BRO THE FILE PATH IS NOT GOOD!"
    
    try {
        let response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: 'auto'
        })
        console.log('upload successfull:', response.url)
        return response
    } catch (error) {
        fs.unlinkSync(localFilePath)
        return "FAILED TO UPLOAD FILE TO CLOUNDINARY";
    }

}

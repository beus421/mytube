import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { User } from '../models/User.modal.js'
import { uploadToCloudinary } from "../utils/Cloudinary.js";

const registerUser = asyncHandler(async (req, res) => {

    // 1. Get details from the user :
    // {fullname, email, username, password, avatar, coverImage}

    // 2. Validate the data

    // 3. Check if user already exists in DB

    // 4. Upload the images to cloudinary

    // 5. Create the user, and see if created successfully

    // 6. send res

    const {fullname, email, username, password} = req.body
    
    if(
        [fullname, email, username, password].some(
            (field) => field?.trim() === "" 
        )
    ){
        throw new ApiError(400, 'field is missing')
    }

    const userExists = User.findOne(
        {$or: [{email}, {username}]}
    )

    // uncomment this 
    // if(userExists){
    //     throw new ApiError(409, 'User already exists')
    // }

    const avatar = req.files?.avatar[0]?.path
    const coverImage = req.files?.coverImage[0]?.path

    if(!avatar){
        throw new ApiError(400, 'avatar image is missing')
    }

    const avatarUpload = await uploadToCloudinary(avatar)
    const coverImageUpload = await uploadToCloudinary(coverImage)

    if(!avatarUpload){
        throw new ApiError(500, 'avatar image upload failed')
    }

    const user = await User.create(
        {
            fullname: fullname,
            email: email,
            username: username.toLowerCase(),
            password: password,
            avatar: avatarUpload.url,
            coverImage: coverImageUpload.url || ''
        }
    )

    const createdUser = await User.findById(user._id).select(
        '-password -refreshToken'
    )

    if(!createdUser){
        throw new ApiError(500, 'user creation failed :(')
    }

    return res.status(201).json(
        new ApiResponse(200, 'user created successfully!', createdUser)
    ) 
})

export {
    registerUser
}
import mongoose, {Schema} from 'mongoose'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    fullname: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
    },
    avatar: {
        type: String,
        requried: true
    },
    coverImage: {
        type: String,
    },
    watchHistory: [
        {
            type: Schema.Types.ObjectId,
            ref: "Video"
        }
    ],
    password: {
        type: String,
        requried: [true, 'Password is Required!']
    },
},{
    timestamps: true
})

userSchema.pre("save",
    async function (next) {
        if(!this.isModified("password")) return next();
        this.password = await bcrypt.hash(this.password, 10)
        next()
    }
)

userSchema.method.isPasswordCorrect = async function (password){
   return await bcrypt.compare(password, this.password)
}

userSchema.method.generateAccessToken = function (){
    jwt.sign(
        {
            _id: this.id,
          username: this.username,
          fullname: this.fullname,
          email: this.email
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        },

    )
}

userSchema.method.generateRefreshToken = function (){
    jwt.sign(
        {
            _id: this.id,
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        },

    )
}

export const User = mongoose.model('User', userSchema)
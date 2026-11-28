// schema
import { model, Schema } from "mongoose";
const userSchema = new Schema(
    {
        name:{
            type: String,
            require: true,
            minLength : 3,
            maxLength : 20,
            trim: true
        },
        email:{
            type: String,
            require: true,
            minLength : 3,
            maxLength : 40,
            trim: true,
            lowercase: true,
            unique: true
        },
        password:{
            type: String,
            require: function (){
                return this.provider == "local"; // true in case local
            },
        },
        provider: {
            type: String,
            enum: ['local', 'google', 'facebook'],
            default: 'local'
        },
        isDeleted: {
            type: Boolean,
            default:false
        },
        isVerified: {
            type: Boolean,
            default:false // true when email verification
        },
        dob: Date,
        gender:{
            type: String,
            enum: ['male', 'female'],
            default: 'male'
        }
    },
    {
        timestamps: {
            createdAt: true,
            updatedAt: false
        }
    }
)

// users

export const User = model('User',userSchema)



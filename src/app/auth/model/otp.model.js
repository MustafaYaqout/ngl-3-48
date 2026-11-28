// schema
import { model, Schema } from "mongoose";

const otpSchema = new Schema(
    {
    code:{type: String, length: 6},
    email:{type:String, require:true , lowercase:true , trim:true},
    expiresAt: {type:Date, require:true , index: {expires: 0}}
    },{
        timestamps:{
            createdAt: true,
            updatedAt: false
        }
})

// model

export const OTP = model('OTP', otpSchema)
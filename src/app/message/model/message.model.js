// schema message
import { model, Schema } from "mongoose";
const messageSchema = new Schema(
    {
        content:{
            type:String,
            required: true,
            minLength: 1,
            maxLength: 200,
            trim:true
        },
        receiver:{
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        receiver:{
            type: Schema.Types.ObjectId,
            ref: 'User'
        },
        isDeleted:{
            type:Boolean,
            default: false
        }

    },
    {
        timestamps:{
            createdAt:true,
            updatedAt:true
        }
    }
  
)

// message

export const Message = model('Message',messageSchema)



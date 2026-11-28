import {User} from "../model/user.model.js";

export async function updataUserByEmail(email, updatedData){
    return await User.findOneAndUpdate(
        {email:email},
        updatedData,
        {returnDocument:"after"}
    )
}
import {AppError} from "../../common/error/error.js";

export const userNotExist = new AppError("user does not exist.", 404)
export const userAlreadyExists = new AppError(" user already exists.", 409)
export const userAlreadyVerifies = new AppError(" user already verified.",403)
export const userNotVerified = new AppError(" user Not verified.",403)
import {AppError} from '../../common/error/error.js'

export const otpExpired = new AppError("otp expired.",403)
export const invalidCode = new AppError("invalid code.",409)
export const invalidEmail = new AppError("invalid email.",409)
export const InvalidPassword = new AppError(" invalid password.",409)

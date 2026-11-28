import {sendEmail} from '../../../common/mail/nodemailer.js'
import * as authRepo from '../repository/auth.repository.js'
import * as otpRepo from '../repository/otp.repository.js'
import * as userRepo from '../../user/repository/user.repository.js'
import * as error from '../../user/errors.js'
import {toMs} from "../../../common/ulits/time.js";
import {invalidCode, InvalidPassword,otpExpired} from "../errors.js";
import {generateOTPCode} from "../../../common/ulits/otp.js";
import {generateToken} from "../utils/token.js";
import {comparePassword, hashPassword} from "../utils/hash.js";


//register account
export async function register(userData) {
    //1. check user existence
        const userExist = await authRepo.checkUserExistByEmail(userData.email)
    //2. if yes, throw error
        if(userExist) throw error.userAlreadyExists
    //3. if no, 
    //  - prepare data and hash password
        userData.password = await hashPassword(userData.password)
    //4.  save email in database -- but --> isVerified : false
       const createUser = await authRepo.createUser(userData)
       //6. save otp in database 
       //- generate otp and save
        const otp = generateOTPCode()
        await otpRepo.createOtp({
            code:otp,
            email: userData.email,
            expiresAt: new Date(Date.now() +toMs(5,'minutes'),)
        });
       //5. send email otp to verified 
       sendEmail(
        userData.email,
        'verification_code',
        `<h1>You verification code is ${otp}</h1>`
        );

       return createUser;
}


// verify account
export async  function verifyAccount(email, code){
    // 1. check user
    const user = await authRepo.checkUserExistByEmail(email); // check user in database
    if(!user)throw error.userNotExist // if not exist
    if(user.isVerified === true) throw error.userAlreadyVerifies; // if email is verified
    // 2. check otp
    const otp = await otpRepo.getOtpByEmail(email) // get email by otp
    if(!otp) throw otpExpired // if otp == null
    if(otp.code !== code) throw invalidCode// if code is not equal
    // 3. switch your isVerified
    const updatedUser = await userRepo.updataUserByEmail(email,{isVerified:true})
    // 4. delete otp from db
    await otpRepo.deleteOTPByEmail(email)

    return updatedUser;
}

// login account
export async function login(email, password){
    //1. check email
    const user = await authRepo.checkUserExistByEmail(email); // {} | null
    if(!user)throw error.userNotExist; // not exist
    if(user.isVerified === false) throw error.userNotVerified;
    //2. check password
    const match = await comparePassword(password, user['password']);
    if(!match) throw InvalidPassword;
    //3. generate access token

    return generateToken({id: user._id,name: user.name})
}

// send otp
export async function sendOtp(email){
    // 1 check
    const userExist = await authRepo.checkUserExistByEmail(email);
    if(!userExist) throw error.userNotExist;
    if(userExist.isVerified === true) throw error.userAlreadyVerifies
    //2 delete otp
    await  otpRepo.deleteOTPByEmail(email);
    // 3 generate otp
    const otpCode = generateOTPCode()
    // 4 create otp in db
    await otpRepo.createOtp({
        code:otpCode,
        email:email,
        expiresAt:Date.now() + toMs(3,'minutes'),
    })
    // 5 send otp to email
    await sendEmail(email, 'New OTP',`<p> Your new OTP is ${otpCode}</p>`)
}


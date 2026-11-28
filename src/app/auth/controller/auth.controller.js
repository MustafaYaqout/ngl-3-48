import * as authService from '../service/auth.service.js'
import {toMs} from '../../../common/ulits/time.js'

// register
export async function register(req, res ,next) {
    
    try{
    const userCreated = await authService.register(req.body)
    res.status(201).json({
        message: 'User created Success',
        success: true,
        data : userCreated
    })
    } catch(err) { 
    next(err)
}
}

// verifyAccount
export async  function  verifyAccount(req, res ,next) {
    try {
        const {email ,code }= req.body
        const updatedUser = await authService.verifyAccount(email,code)
        res.status(201).json({
            message: 'User verified Success',
            data: updatedUser,
        })
    } catch (err) {
        next(err)
    }
}

// login
export async function login(req, res ,next) {
    try{
        const {email ,password }= req.body
        const token = await authService.login(email,password)
        res.cookie('access_token',token,{
            httpOnly: true,
            maxAge:toMs(1,'hours'),
        })
        res.json({
            message: 'User login Success',
            success: true,
        })
    } catch (err) {
        next(err)
    }
}

// send email

export async function sendOtp(req, res ,next) {
    try{
    const {email}= req.body
        await authService.sendOtp(email)
        res.json({message:"new otp send,check user email", success:true})
    } catch (err){
        next(err)
    }
}
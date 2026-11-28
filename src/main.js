import {config} from 'dotenv'
// loading env variable
config(); 

import './common/db/mongoose.js'
import express from "express"
import authRouter from "./app/auth/auth.route.js"
import messageRouter from "./app/message/message.route.js"
import userRouter from "./app/user/user.route.js"
import {logger} from "./common/logger/logger.js";

const app = express()

// - parse incoming request
app.use(express.json())

// - routes navigate to features
app.use('/auth', authRouter)
app.use('/user', userRouter)
app.use('/message', messageRouter)
//- global error

app.use((err, req, res, next) => {
    logger.error(err.message, err);
    if(err.isOperational === true ){
        return res.status(err.statusCode).json({
            message: err.message,
            success: false,
            stack:err.stack,
    });
    }
    return res.status(500).json({
        message: 'Something went wrong',
        success: false,
    })
})


// - global server handler



// - port
app.listen(3000, () => logger.info('Server is online inport 3000'))



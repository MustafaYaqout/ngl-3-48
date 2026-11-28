import mongoose from "mongoose";
import {config} from 'dotenv'
// loading env variable
config(); 
mongoose.connect(process.env.MONGODB_URL)
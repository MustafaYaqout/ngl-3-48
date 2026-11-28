// create transporter
import nodemailer from "nodemailer";
// transporter for def the server and mail
const transporter = nodemailer.createTransport({
    host:"smtp.gmail.com",
    port: 587,
    secure:false,
    auth: {
        user:process.env.NODEMAILER_EMAIL,
        pass:process.env.NODEMAILER_PASS
    }
})


export async function sendEmail (to, subject, html){

    await transporter.sendMail({
        from: `"NGL-App" <${process.env.NODEMAILER_EMAIL}>`,
        to:to,
        subject:subject,
        html: html

    })
}
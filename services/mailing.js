import nodemailer from "nodemailer";
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 587,
  secure: false, 
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASS,
  },
});



export async function enviar({ to, subject, text, html }) { 
  
  if (!to || !subject || (!text && !html)) {
     throw new Error("Faltan parámetros para enviar el correo");
     }

 const mailOptions = {
    from: process.env.GMAIL_USER,
    to,
    subject,
    html,
    text
    
};

 const info = await transporter.sendMail(mailOptions);
 console.log("Resultado:", info);

 return info;

};



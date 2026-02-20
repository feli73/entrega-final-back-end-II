import authService from '../../services/authService.js'
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import mailProxy from '../proxies/mailProxy.js';
import User from "../../src/dao/models/userModel.js"; 
import dotenv from "dotenv";
dotenv.config();






class AuthController{
    constructor(authService){
     this.authService = authService;

    }

 register =  async (req, res) => {

 try {
    const user = await this.authService.register(req.body);
    res.status(201).json({ status: 'success', payload: user })
 }catch(err){
    res.status(400).json({ status: "error", message: err.message })
 }

};




  login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const result = await this.authService.login(email, password);
    res.json({ status: "success", payload: result });
  } catch (error) {
    res.status(401).json({ status: "error", message: error.message });
  }
};



  forgotPassword = async (req, res) => {

 const {email} = req.body;
 const user = await User.findOne({email});
 if (!user) return res.status(404).json({error: "Usuario no encontrado"})

   const token = jwt.sign(
      { userId:user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
   );



     

      await mailProxy ({
        to: user.email,
      subject: "Recuperación de contraseña",
       html: ` <p>Haz clic en el siguiente enlace para recuperar tu contraseña:</p>
        <a href="http://localhost:3000/reset-password?token=${token}">
         Recuperar contraseña 
         </a> 
         `,
       });


    res.json({ message: "Correo enviado" });
      };




  resetPassword = async (req, res) => {

    const { token, newPassword } = req.body;

    try {

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    if(!user) return res.status(404).json({error: "Usuario no encontrado"});


   const isSame = await bcrypt.compare(newPassword, user.password);
   if(isSame) {
      return res.status(400).json({ error:"La nueva contraseña no puede ser igual a la anterior" })
   }


    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({ message: "Contraseña actualizada correctamente" });
    } catch (err) {
      res.status(400).json({ error: "Token inválido o expirado" });

    } 

      };




}



const authController = new AuthController(authService)


export default authController;







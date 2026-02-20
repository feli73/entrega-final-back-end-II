import bcrypt from 'bcrypt';
import  userModel   from '../dao/models/userModel.js';
import jwt from 'jsonwebtoken';


class AuthManager{

constructor(model){
    this.model = model;
}


register = async(data) => {
 const exist =  await this.model.findOne({ email: data.email });
 if(exist) throw new Error('El mail ya esta registrado.')

 const hashedPassword = await bcrypt.hash(data.password, 10);
 const nuevoUsuarioModel = new this.model({ ...data, password: hashedPassword })

 return await nuevoUsuarioModel.save();
}




login = async (email, password) => {
  const user = await this.model.findOne({ email });
  if(!user) throw new Error('Usuario no encontrado')

  const match = await bcrypt.compare( password, user.password );
  if(!match) throw new Error('credenciales inválidas.');


   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' } )
   return  token;


}


}



export const authManager = new AuthManager(userModel);
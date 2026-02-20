import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import userRepository from '../repository/userRepository.js';
import AuthDto from '../dto/authDto.js';
import UserDto from '../dto/userDto.js';


class AuthService{

constructor(model){
    this.model = model;
}


register = async(data) => {
 const exist =  await this.model.getByEmail(data.email );
 if(exist) throw new Error('El mail ya esta registrado.')

 
 const finalRole = data.role && data.role === "admin" ? "admin" : "user";
 
 const user = await this.model.create({ 
    ...data,
    role: finalRole
})

 return new UserDto(user);
}




login = async (email, password) => {
  const user = await this.model.getByEmailRaw(email);
  console.log("Login input:", { email, password });
  console.log("User from DB:", user);

  if (!user) throw new Error("Usuario no encontrado");

  const match = await bcrypt.compare(password, user.password);
  
  console.log("Password enviada:", password);
  console.log("Hash en DB:", user.password);
  console.log("Match result:", match);
  
  if (!match) throw new Error("Credenciales inválidas");

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  return new AuthDto({ ...user._doc, token });
};



}


const authService = new AuthService(userRepository);

export default authService;
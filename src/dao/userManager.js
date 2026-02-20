import  userModel  from "./models/userModel.js";
import bcrypt from 'bcrypt'


class UserManager{
    constructor(model){
        this.model = model;
    }


    
    create = async (userData) => {

    try {
        const hashedPassword = bcrypt.hashSync(userData.password, 10);
        const newUser = {...userData, password:hashedPassword};
        return  await  this.model.create(newUser)

    } catch(err){
      throw new Error(err)

    } 


    }



    getAll = async () => {
     try {
       return await this.model.find();

     } catch(err){

        throw new Error(err)
     }


    }


    getById = async (id) => {

   try{
    return await this.model.findById(id)    

   }catch(err){

    throw new Error(err)

   }

    }



    update = async (id, userData) => {

        try {
        
       if(userData.password){
        userData.password = bcrypt.hashSync(userData.password, 10)
       }       

     return await this.model.findByIdAndUpdate(id, userData, {new: true});

        }catch(err){

        throw new Error(err)

        }


    }



     
    delete = async (id) => {

     try {
     return await this.model.findByIdAndDelete(id)
     

     }catch(err){

     throw new Error(err)

     }


    }




    getByEmail = async (email) => {

  try {
    return await this.model.findOne({ email });
  } catch (err) {

    throw new Error(err);

  }

    }

}


export const userManager = new UserManager(userModel)
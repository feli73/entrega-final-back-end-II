import mongoose from 'mongoose';
const { Schema } = mongoose; 

const UserSchema = new Schema({  


    first_name: {
    
    type: String
    
     },

     last_name: {

     type: String
    }, 

     email: {
        type: String,
        unique: true

     },

     age: {

        type: Number

     },
       password: {

         type: String,

       }, 

       cart: {

         type: mongoose.Schema.Types.ObjectId,
         ref: 'carts'

       }, 

      role: {

      type: String,
      default: 'user'

      } 


}) 



 const userModel = mongoose.model('user', UserSchema);
 export default userModel;
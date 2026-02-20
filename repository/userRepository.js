import UserDto from "../dto/userDto.js";
import { userManager } from "../src/dao/userManager.js";

class UserRepository{
 constructor(manager){
  this.manager = manager;

}

async create(userData) {

 const doc = await this.manager.create(userData);
 return new UserDto(doc)

}

async getAll() {

const docs = await this.manager.getAll();
return docs.map(doc => new UserDto(doc))

}


async getById(id) {
 const doc = await this.manager.getById(id);
 return new UserDto(doc);


}



async getByEmail(email) {
   const doc = await this.manager.getByEmail(email);
    return doc ? new UserDto(doc) : null; 
  }



async getByEmailRaw(email) {
  return await this.manager.getByEmail(email); 
}




async update(id, userData) {
  
 const doc = await this.manager.update(id, userData);
 return new UserDto(doc);  
}


async delete(id) {
 const doc = await this.manager.delete(id);

 return new UserDto(doc);


}



}






const userRepository = new UserRepository(userManager)

export default userRepository;
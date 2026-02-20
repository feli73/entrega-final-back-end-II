import userService from '../../services/userService.js';

 class UserController{

  constructor(service){

    this.service = service;

  }



    create =  async (req, res) => {

    try{
      const result = await this.service.create(req.body);
      res.send({ status:'success', payload: result });

    } catch(error){

    res.status(400).send({ status:"error", message: error.message });

    }
}




 getAll = async(req, res) => {

try{
  const result = await this.service.getAll();
  res.send({ status: 'success', payload: result })

}catch(err){

  res.status(400).send({ status: 'error', message: 'Error al cargar todos los usuarios' })

}
};



getById = async(req, res) => {
 try {
   const result = await this.service.getById(req.params.id);
   res.send({ status: 'success', payload: result })
 
} catch(err){
  res.status(400).send({ status: 'error', message: 'error al cargar el usuarios' })

 }
};



update = async(req, res) => {

try{
  const result = await this.service.update(req.params.id, req.body);
  res.send({ status: 'success', payload: result });
}catch(err){
  res.status(400).send({ status: 'error', message: 'error al actualizar el usuario' })

}

}



delete = async(req, res) => {

  try{

    const result = await this.service.delete(req.params.id);
    res.send({ status: 'success', payload: result });

  }catch(err){
   res.status(400).send({ status:'error', message: 'Error al eliminar el usuario' })

  }

}




 }




 const userController = new UserController(userService)

export default userController;











import { userManager } from "../dao/userManager.js";
import { Router } from 'express';

 const router = Router();


 router.post('/', async(req, res) => {

    try{
      const result = await userManager.create(req.body);
      res.send({ status:'success', payload: result });

    } catch(error){

    res.status(400).send({ status:"error", message: 'error al crear el usuario' });

    }
});



router.get('/', async(req, res) => {

try{
  const result = await userManager.getAll();
  res.send({ status: 'success', payload: result })

}catch(err){

  res.status(400).send({ status: 'error', message: 'Error al cargar todos los usuarios' })

}
});


router.get('/:id', async(req, res) => {
 try {
   const result = await userManager.getById(req.params.id);
   res.send({ status: 'success', payload: result })
 
} catch(err){
  res.status(400).send({ status: 'error', message: 'error al cargar el usuarios' })

 }
});


router.put('/:id', async(req, res) => {

try{
  const result = await userManager.update(req.params.id, req.body);
  res.send({ status: 'success', payload: result });
}catch(err){
  res.status(400).send({ status: 'error', message: 'error al actualizar el usuario' })

}

})




router.delete('/:id', async(req, res) => {

  try{

    const result = await userManager.delete(req.params.id);
    res.send({ status: 'success', payload: result });

  }catch(err){
   res.status(400).send({ status:'error', message: 'Error al eliminar el usuario' })

  }

})





export default router;











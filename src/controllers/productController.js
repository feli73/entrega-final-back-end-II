import productService from '../../services/productService.js'



class ProductController{
 constructor(service){
  this.service = service ;

}





 getAllProducts =  async (req, res) => {
    const result = await this.service.getAllProducts(req.query);

    res.send({
        status: 'success',
        payload: result
    });
}




getProductByID =  async (req, res) => {

    try {
        const result = await this.service.getProductByID(req.params.pid);
        res.send({
            status: 'success',
            payload: result
        });
    } catch (error) {
        res.status(400).send({
            status: 'error',
            message: error.message
        });
    }
};




createProduct =  async (req, res) => {
   
      try {
       const result = await productService.createProduct(req.body);
       res.send({ status:'success', payload: result })
       
      } catch (error) {

       res.status(400).send({ status: 'error', message: 'Error al crear producto' });

      }


  }




  updateProduct = async (req, res) => {
    
  try {
      const result = await productService.updateProduct(req.params.pid, req.body);
      res.send({ status: 'success', payload: result });
  } catch (error) {
    res.status(400).send({ status: 'error', message: 'Error al actualizar producto' });


  }


  }
  




 

deleteProduct = async (req, res) => {
   
  try {
      const result = await productService.deleteProduct(req.params.pid);
      res.send({ status: 'success', payload: result });
  } catch (error) {
    res.status(400).send({ status: 'error', message: 'Error al actualizar eliminar el producto' });


  }


  }
  




}



const productController = new ProductController(productService);

export default productController;
import productRepository from "../repository/productRepository.js";

class ProductService{
 
  async getAllProducts(params){

   return await productRepository.getAllProducts(params);

  } 


async getProductByID(id) {

   const product =  await productRepository.getProductByID(id)
   if(!product) throw new Error("Producto no encontrado");
    return product;
}



async createProduct(productData){

 if(!productData.title || !productData.price){

 throw new Error("El producto debe tener título y precio");


 }

 return await productRepository.createProduct(productData);

}



async updateProduct(id, productUpdate) {

 const result = await productRepository.updateProduct(id, productUpdate);
 if(result.modifiedCount === 0) throw new Error ("No se pudo actualizar el producto");
 return result;

}


async deleteProduct(id) {

const result = await productRepository.deleteProduct(id);
if(result.deletedCount === 0) throw new Error("No se pudo eliminar el producto");

return result;

}

}


const productService = new ProductService();
export default productService;
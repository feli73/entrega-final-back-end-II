import ProductDto from "../dto/productDto.js";
import { productDBManager } from "../src/dao/productDBManager.js";


class ProductRepository{
  constructor(manager) {
   this.manager = manager

  }


  async getAllProducts(params){

    const result = await this.manager.getAllProducts(params)

    result.docs = result.docs.map(doc => new ProductDto(doc));
    
    return result;
  }

   

  async getProductByID(id) {

  const doc = await this.manager.getProductByID(id);


  return doc ? new ProductDto(doc) : null;

  }



  async createProduct(productData){

    const doc = await this.manager.createProduct(productData);

    return new ProductDto(doc);


  }


  async updateProduct(id, productUpdate){

    
    const doc = await this.manager.updateProduct(id, productUpdate)

    return doc ; 
}


async deleteProduct(id) {

  const doc = await this.manager.deleteProduct(id);

  return doc;

}

}



const productRepository = new ProductRepository( new productDBManager());

export default productRepository;
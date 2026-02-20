import CartDto from '../dto/cartDto.js';

class CartRepository{
 constructor(manager){
  this.manager = manager;

 }

async createCart(userId) {

    const cart = await this.manager.createCart({ user: userId });

    return new CartDto(cart)

}


async getCartByID(cid) {

 const cart = await this.manager.getProductsFromCartByID(cid);

 return new CartDto(cart);

}



async getCartRawByID(cid) {
   return await this.manager.getProductsFromCartByID(cid);
}




async getAllCarts() {

const carts = await this.manager.getAllCarts();

return carts.map(c => new CartDto(c))

}


  
async addProductByID(cid, pid) {

 const cart = await this.manager.addProductByID(cid, pid);

 return new CartDto(cart);

}



async deleteProductByID(cid, pid) {

  const cart = await this.manager.deleteProductByID(cid, pid);

  return new CartDto(cart);

}



async updateAllProducts(cid, products) {

 const cart = await this.manager.updateAllProducts(cid, products)

  return new CartDto(cart);


}


async updateProductByID(cid, pid, quantity) {

const cart = await this.manager.updateProductByID(cid, pid, quantity);

const populatedCart = await cart.populate("user").populate("products.product");
 return new CartDto(populatedCart);

}


async deleteAllProducts (cid) {

const cart = await this.manager.deleteAllProducts(cid);

return new CartDto(cart);


}


}






export default CartRepository;
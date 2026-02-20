import { cartDBManager } from "../src/dao/cartDBManager.js";
import CartRepository from "../repository/cartRepository.js";
import { productDBManager } from "../src/dao/productDBManager.js";
import Ticket from "../src/dao/models/ticketModel.js";
import crypto from "crypto";
import productModel from "../src/dao/models/productModel.js";

class CartService{
 constructor(repository){
   this.repository = repository

}



async createCart(userId) {

    
   if(!userId) {

    throw new Error("El carrito debe estar asociado a un usuario")
   }


   console.log("Creando carrito para usuario:", userId);

    return await this.repository.createCart(userId)


}



async getCartByID(cid) {

  const cart = await this.repository.getCartByID(cid)

  if(!cart) {
    throw new Error (`Carrito ${cid} no encontrado`)

  }

  return cart;
}


async getAllCarts() {

const carts = await this.repository.getAllCarts();

if(!carts || carts.length === 0){

    throw new Error('No existen carritos aún')

}

return carts

}



async addProductByID(cid, pid, quantity = 1, userId) {
  const cart = await this.repository.getCartByID(cid);
  
  console.log("Dueño del carrito:", cart.user);
  console.log("Usuario que intenta modificar:", userId);


  if (!cart) {
    throw new Error('No existe el carrito');
  }


 if (!cart.user) { throw new Error("El carrito no tiene usuario asignado"); }

  
  if (cart.user._id.toString() !== userId.toString()) {
    throw new Error("No tienes permiso para modificar este carrito");
  }

  const product = await productModel.findById(pid);
  if (!product) {
    throw new Error('Producto no encontrado');
  }

  if (product.stock <= 0) {
    throw new Error('El producto no tiene suficiente stock');
  }

  const updatedCart = await this.repository.addProductByID(cid, pid, quantity);
  return updatedCart;
}







async deleteProductByID(cid, pid, userId) { 
  const cart = await this.repository.getCartByID(cid);
   if (!cart) throw new Error('No existe el carrito');
    if (cart.user._id.toString() !== userId.toString()) { 
      throw new Error("No tienes permiso para modificar este carrito");
     } 
     return await this.repository.deleteProductByID(cid, pid);
     }



async updateAllProducts(cid, products) {

 const cart = await this.repository.updateAllProducts(cid, products)


    if(!cart){

    throw new Error('No existe el carrito')

  }

  return cart;


}





async updateProductByID(cid, pid, quantity, userId) {
  const cart = await this.repository.getCartByID(cid);

  console.log("Carrito completo:", cart); 
  console.log("Tipo de cart.user:", typeof cart.user); 
  console.log("Valor de cart.user:", cart.user);
  console.log("cart.user._id:", cart.user?._id);

  if (!cart) {
    throw new Error('No existe el carrito');
  }

  if (!cart.user) {
    throw new Error("El carrito no tiene usuario asignado");
  }

  // 👇 Ajuste: si está poblado uso _id, si no uso cart.user directamente
  const cartUserId = cart.user._id ? cart.user._id.toString() : cart.user.toString();

  if (cartUserId !== userId.toString()) {
    throw new Error("No tienes permiso para modificar este carrito");
  }

  console.log("ID del dueño del carrito:", cartUserId);
  console.log("ID del usuario logueado:", userId.toString());

  return await this.repository.updateProductByID(cid, pid, quantity);
}





async deleteAllProducts(cid, userId) {
   const cart = await this.repository.getCartByID(cid);
    if (!cart) throw new Error('No existe el carrito');
     if (cart.user._id.toString() !== userId.toString()) { 
      throw new Error("No tienes permiso para vaciar este carrito");
     } 
     return await this.repository.deleteAllProducts(cid); 
    }




    




async purchaseCart(cid, purchaserEmail, userId) {

const cart = await this.repository.getCartRawByID(cid);
if(!cart) throw new Error(`Carrito ${cid} no encontrado`);

if (cart.user._id.toString() !== userId.toString()) {
   throw new Error("No tienes permiso para comprar este carrito");
   }



let total = 0;
let productsNotProcessed = [];
const purchasedProducts = [];
const arrayTicket = [];


for (let item of cart.products) {

 arrayTicket.push({
  productId: item.product._id,
  title: item.product.title,
  quantity: item.quantity,
  price: item.product.price
 })



 if (item.product.stock >= item.quantity) {
  item.product.stock -= item.quantity;

  await item.product.save();

  total += item.product.price * item.quantity;


  purchasedProducts.push({
    productId: item.product._id,
    quantity: item.quantity,
    price: item.product.price


  });

 } else {
  productsNotProcessed.push(item.product._id);
 }


}


 if (total === 0) {
    return {
      message: "No se pudo procesar ningún producto",
      productsNotProcessed
    };
  }



const ticket = await Ticket.create({

  code: crypto.randomUUID(),
  amount:total,
  purchaser: purchaserEmail,
  products: arrayTicket


});




cart.products = cart.products.filter(item => !productsNotProcessed.includes(item.product._id));


cart.products = [];

await cart.save();




return { ticket, productsNotProcessed }

}




}


const productManager = new productDBManager();
const manager = new cartDBManager(productManager); 
const repository = new CartRepository(manager);

const cartService = new CartService(repository); 

export default cartService;



class CartDto {
  constructor(cart) {
    this.id = cart._id;
    this.user = cart.user;

    this.products = cart.products.map(p => ({  
      productId: p.product._id,
      name: p.product.title,
      price: p.product.price,
      quantity: p.quantity,
    }));
  }
}

export default CartDto;

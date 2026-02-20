

class ProductDto{
  constructor(productDoc){

    this.title = productDoc.title,
    this.description = productDoc.description,
    this.code = productDoc.code,
    this.price = productDoc.price,
    this.stock = productDoc.stock,
    this.category = productDoc.category,
    this.thumbnails = productDoc.thumbnails


  }


}


export default ProductDto;
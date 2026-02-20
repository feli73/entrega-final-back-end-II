import { productDBManager } from '../dao/productDBManager.js';
import { cartDBManager } from '../dao/cartDBManager.js';


class ViewsController{
    constructor(productManager, cartManager){
     this.productManager = productManager;
     this.cartManager = cartManager;

    }



getAllProducts =  async (req, res) => {
    const products = await this.productManager.getAllProducts(req.query);

    res.render(
        'index',
        {
            title: 'Productos',
            style: 'index.css',
            products: JSON.parse(JSON.stringify(products.docs)),
            prevLink: {
                exist: products.prevLink ? true : false,
                link: products.prevLink
            },
            nextLink: {
                exist: products.nextLink ? true : false,
                link: products.nextLink
            }
        }
    )
}



getRealTimeProducts = async (req, res) => {
    const products = await this.productManager.getAllProducts(req.query);
    res.render(
        'realTimeProducts',
        {
            title: 'Productos',
            style: 'index.css',
            products: JSON.parse(JSON.stringify(products.docs))
        }
    )
};



getProductsFromCartByID = async (req, res) => {
    const response = await this.cartManager.getProductsFromCartByID(req.params.cid);

    if (response.status === 'error') {
        return res.render(
            'notFound',
            {
                title: 'Not Found',
                style: 'index.css'
            }
        );
    }

    res.render(
        'cart',
        {
            title: 'Carrito',
            style: 'index.css',
            products: JSON.parse(JSON.stringify(response.products))
        }
    )
};


} 



const productManager = new productDBManager();
const cartManager = new cartDBManager(productManager);


const viewsController = new ViewsController(productManager, cartManager);
export default viewsController;
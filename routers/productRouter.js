const {Router} = require("express");
const productRouter = Router();
const productController = require("../controllers/productController"); 

productRouter.get("/", productController.getProducts);
productRouter.get("/edit/:productId", productController.editProduct);
productRouter.post("/edit/:productId", productController.postEditProduct);
productRouter.post("/delete/:productId", productController.deleteProduct);

module.exports = productRouter;
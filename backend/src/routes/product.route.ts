import { Router } from "express";
import { ProductController } from "../controllers/Product.controller";

const productController = new ProductController();

const ProductRouter = Router();

ProductRouter.get("/get", productController.getProducts);
ProductRouter.get("/get/:id", productController.getProductById);

export default ProductRouter;

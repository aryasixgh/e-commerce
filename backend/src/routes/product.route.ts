import { Router } from "express";
import { ProductController } from "../controllers/Product.controller";
import { passRole } from "../middleware/auth.middleware";

const productController = new ProductController();

const ProductRouter = Router();

ProductRouter.get("/get", passRole, productController.getProducts);
ProductRouter.get("/get/:id", passRole, productController.getProductById);

export default ProductRouter;

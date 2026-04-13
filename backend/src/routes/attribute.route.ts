import { Router } from "express";
import { AttributeController } from "../controllers/Attribute.controller";

const AttributeRouter = Router();

const attributeController = new AttributeController();

AttributeRouter.get("/get/:productId", attributeController.getAttributes);

export default AttributeRouter;

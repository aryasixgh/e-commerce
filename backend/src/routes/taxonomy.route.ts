import { Router } from "express";
import { TaxonomyController } from "../controllers/Taxonomy.controller";

const taxonomyController = new TaxonomyController();

const TaxonomyRouter = Router();

TaxonomyRouter.get("/types", taxonomyController.getAllTypes);
TaxonomyRouter.get("/category/:typeId", taxonomyController.getCategoryByType);
TaxonomyRouter.get(
  "/sub-category/:categoryId",
  taxonomyController.getSubcategoriesByCategory,
);
TaxonomyRouter.get("/sub-category", taxonomyController.getAllSubCategories);

export default TaxonomyRouter;

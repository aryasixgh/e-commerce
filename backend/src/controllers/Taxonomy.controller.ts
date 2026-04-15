import { NextFunction, Response, Request } from "express";
import { AppDataSource } from "../data.source";
import { Type } from "../entities/Type";
import { BadRequestError } from "../utils/ErrorTypes.util";
import { Category } from "../entities/Category";
import { SubCategory } from "../entities/SubCategory";

export class TaxonomyController {
  /**
   * Returns all types in the Types repo
   * @param req
   * @param res
   * @param next
   * @returns
   */
  getAllTypes = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const typeRepo = AppDataSource.getRepository(Type);

      const types = await typeRepo.find({ order: { name: "ASC" } });

      res
        .status(200)
        .json({ success: true, message: "Listing all types", data: { types } });
    } catch (err) {
      next(err);
    }
  };

  /**
   * Returns all categories in a specified type
   * @param req
   * @param res
   * @param next
   * @returns
   */
  getCategoryByType = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const typeId = parseInt(req.params.typeId as string);

      if (isNaN(typeId)) {
        return next(new BadRequestError("Missing type Id"));
      }

      const categoryRepo = AppDataSource.getRepository(Category);

      const categories = await categoryRepo.find({
        where: { type: { id: typeId } },
        order: { name: "ASC" },
      });

      res.status(200).json({
        success: true,
        message: "Listing all categories in type",
        data: { categories },
      });
    } catch (err) {
      next(err);
    }
  };

  /**
   * Returns all sub-categoies in a category
   * @param req
   * @param res
   * @param next
   */
  getSubcategoriesByCategory = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const categoryId = parseInt(req.params.categoryId as string);

      if (isNaN(categoryId)) {
        return next(new BadRequestError("Missing category Id"));
      }
      const subCategoryRepo = AppDataSource.getRepository(SubCategory);

      const subCategories = await subCategoryRepo.find({
        where: { category: { id: categoryId } },
        order: { name: "ASC" },
      });

      res.status(200).json({
        success: true,
        message: "Listing all sub-categories in categories",
        data: { subCategories },
      });
    } catch (err) {
      next(err);
    }
  };

  getAllSubCategories = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const subCategoryRepo = AppDataSource.getRepository(SubCategory);

      const subCategories = await subCategoryRepo.find();

      res.status(200).json({
        success: true,
        message: "Listing all sub-categories",
        data: { subCategories },
      });
    } catch (err) {
      next(err);
    }
  };
}

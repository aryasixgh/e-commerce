import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../data.source";
import { BadRequestError } from "../utils/ErrorTypes.util";
import { Product } from "../entities/Product";
import { Brackets } from "typeorm";
import { stringify } from "node:querystring";
import { UserRole } from "../entities/User";

export class ProductController {
  async getProducts(req: Request, res: Response, next: NextFunction) {
    try {
      const userRole = req.user?.role;
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const {
        inStock,
        minPrice,
        maxPrice,
        subCategoryId,
        categoryId,
        typeId,
        attributeOptionsIds,
        search,
        sort,
      } = req.query;

      const productRepo = AppDataSource.getRepository(Product);
      const query = productRepo
        .createQueryBuilder("product")
        .leftJoinAndSelect("product.subCategory", "subCategory")
        .leftJoinAndSelect("subCategory.category", "category")
        .leftJoinAndSelect("category.type", "type");

      if (userRole === UserRole.ADMIN) {
        query.withDeleted();
      }

      //SEARCH LOGIC
      if (search) {
        const searchTerms = (search as string)
          .toLocaleLowerCase()
          .trim()
          .replace(/[%_]/g, "")
          .split(/\s+/)
          .filter((term) => term.length > 2);

        if (searchTerms.length > 0) {
          query.andWhere(
            new Brackets((qb) => {
              qb.where(
                new Brackets((nameQb) => {
                  searchTerms.forEach((term, i) => {
                    nameQb.andWhere(`product.name LIKE :nameTerm${i}`, {
                      [`nameTerm${i}`]: `%${term}%`,
                    });
                    // query.setParameter(`nameTerm${i}`, `%${term}%`);
                  });
                }),
              ).orWhere(
                new Brackets((descQb) => {
                  searchTerms.forEach((term, i) => {
                    descQb.andWhere(`product.description LIKE :descTerm${i}`, {
                      [`descTerm${i}`]: `%${term}%`,
                    });
                    // query.setParameter(`descTerm${i}`, `%${term}%`);
                  });
                }),
              );
            }),
          );
        }
      }

      // STANDARD FILTERS
      if (inStock === "true") {
        query.andWhere("product.stockQuantity > 0");
      }
      if (minPrice) {
        query.andWhere("product.price >= :minPrice", { minPrice });
      }
      if (maxPrice) {
        query.andWhere("product.price <= :maxPrice", { maxPrice });
      }

      // TAXONOMY FILTERS
      if (subCategoryId) {
        query.andWhere("subCategory.id = :subId", { subId: subCategoryId });
      }
      if (categoryId) {
        query.andWhere("category.id = :catId", { catId: categoryId });
      }
      if (typeId) {
        query.andWhere("type.id = :typeId", { typeId });
      }

      // ATTRIBUTE FILTERS
      if (attributeOptionsIds) {
        const ids = (attributeOptionsIds as string)
          .split(",")
          .map(Number)
          .filter((id) => !isNaN(id));
        if (ids.length > 0) {
          query.andWhere((qb) => {
            const subQuery = qb
              .subQuery()
              .select("subProduct.id")
              .from(Product, "subProduct")
              .innerJoin("subProduct.attributeOptions", "subOptions")
              .where("subOptions.id IN (:...attrIds)")
              .groupBy("subProduct.id")
              .having("COUNT(subOptions.id) = :attrCount")
              .getQuery();
            return "product.id IN " + subQuery;
          });
          query.setParameter("attrIds", ids);
          query.setParameter("attrCount", ids.length);
        }
      }

      // SORTING
      if (sort === "price_asc") {
        query.orderBy("product.price", "ASC");
      } else if (sort === "price_desc") {
        query.orderBy("product.price", "DESC");
      } else {
        query.orderBy("product.createdAt", "DESC");
      }

      // EXECUTION
      const [products, totalItems] = await query
        .skip((page - 1) * limit)
        .take(limit)
        .getManyAndCount();

      res.status(200).json({
        success: true,
        message: "Returning products",
        data: {
          totalItems,
          page,
          totalPages: Math.ceil(totalItems / limit),
          hasNext: page < Math.ceil(totalItems / limit),
          products,
        },
      });
    } catch (err) {
      next(err);
    }
  }

  /**
   * Get single product by id
   * @param req
   * @param res
   * @param next
   * @returns
   */
  async getProductById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = parseInt(req.params.id as string);

      if (isNaN(id)) {
        return next(new BadRequestError("Invalid Product ID"));
      }

      const productRepo = AppDataSource.getRepository(Product);
      // findOne is better if you want to include relations for the detail page
      const product = await productRepo.findOne({
        where: { id },
        relations: ["subCategory", "subCategory.category", "attributeOptions"],
      });

      if (!product) {
        return next(new BadRequestError("Product not found"));
      }

      res.status(200).json(product);
    } catch (err) {
      next(err);
    }
  }
}

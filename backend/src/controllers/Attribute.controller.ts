import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../data.source";
import { Product } from "../entities/Product";
import { group } from "node:console";
import { BadRequestError } from "../utils/ErrorTypes.util";

export class AttributeController {
  getAttributes = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const productId = parseInt(req.params.productId as string);
      if (isNaN(productId)) {
        return next(new BadRequestError("product id must be numeric"));
      }
      const productRepo = AppDataSource.getRepository(Product);
      const product = await productRepo.findOne({
        where: { id: productId },
        relations: ["attributeOptions", "attributeOptions.attribute"],
      });

      if (!product) {
        return next(new BadRequestError("No such product"));
      }

      const options = product?.attributeOptions;

      // groups all attributes possessed by a product 
      const groupedAttributes = options?.reduce<any>((acc, current) => {
        const attr = current.attribute;
        if (!acc[attr.id]) {
          acc[attr.id] = { ...attr, options: [] };
        }
        acc[attr.id].options.push(current);
        return acc;
      }, {});

      res.status(200).json({
        success: true,
        message: "Returning group of attributes for product",
        data: { groupedAttributes },
      });
    } catch (err) {
      next(err);
    }
  };
}

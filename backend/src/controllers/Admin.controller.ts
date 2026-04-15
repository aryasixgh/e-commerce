import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../data.source";
import { User, UserRole } from "../entities/User";
import { BadRequestError } from "../utils/ErrorTypes.util";
import { sessionStore } from "../utils/SessionStore.util";
import { Order } from "../entities/Order";
import { Product } from "../entities/Product";
import { SubCategory } from "../entities/SubCategory";
import { AttributeOptions } from "../entities/AttributeOptions";
import fs from "fs";
import path from "path";

interface PassportSession {
  passport?: {
    user?: number;
  };
}

export class AdminController {
  /**
   * Gets all users using pagination
   * @param req
   * @param res
   * @param next
   */
  getUsers = async (req: Request, res: Response, next: NextFunction) => {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;

    const userRepo = AppDataSource.getRepository(User);

    const [users, userCount] = await userRepo
      .createQueryBuilder("users")
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    res.status(200).json({
      success: true,
      message: "Returning users",
      data: {
        userCount,
        page,
        totalPages: Math.ceil(userCount / limit),
        hasNext: page < Math.ceil(userCount / limit),
        users,
      },
    });
  };

  /**
   * Function to return single user by id
   * @param req
   * @param res
   * @param next
   * @returns
   */
  getUserById = async (req: Request, res: Response, next: NextFunction) => {
    const userId = parseInt(req.params.userId as string);

    if (isNaN(userId)) {
      return next(new BadRequestError("Invalid user id"));
    }

    const userRepo = AppDataSource.getRepository(User);

    const user = await userRepo.findOneBy({ id: userId });

    if (!user) {
      return next(new BadRequestError("User does not exist"));
    }

    res.status(200).json({
      success: true,
      message: "Returning single user",
      data: { user },
    });
  };

  /**
   * Function to lock a user account, works by updating status in DB then deleting session
   * @param req
   * @param res
   * @param next
   */
  lockUser = async (req: Request, res: Response, next: NextFunction) => {
    const userId = parseInt(req.params.userId as string);

    if (!userId) {
      return next(new BadRequestError("User ID needed"));
    }

    const userRepo = AppDataSource.getRepository(User);

    const user = await userRepo.findOneBy({ id: userId });

    if (!user) {
      return next(new BadRequestError(`No user exists with id: ${userId}`));
    }

    if (user.role === UserRole.ADMIN) {
      return next(new BadRequestError("Cannot lock admin"));
    }

    await userRepo.update(userId, { isLocked: true });

    sessionStore.deleteAllForUser(user.id);

    res
      .status(200)
      .json({ success: true, message: "User locked and session revoked" });
  };

  /**
   * Function to unlock user account, does not create session only unlocks account from User table
   * @param req
   * @param res
   * @param next
   * @returns
   */
  unlockUser = async (req: Request, res: Response, next: NextFunction) => {
    const userId = parseInt(req.params.userId as string);

    if (!userId) {
      return next(new BadRequestError("User ID needed"));
    }

    const userRepo = AppDataSource.getRepository(User);

    const user = await userRepo.findOneBy({ id: userId });

    if (!user) {
      return next(new BadRequestError(`No user exists with id: ${userId}`));
    }

    await userRepo.update(userId, { isLocked: false });

    res.status(200).json({ success: true, message: "User account unlocked" });
  };

  /**
   * Function to return all orders
   * @param req
   * @param res
   * @param next
   */
  viewAllOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      const orderRepo = AppDataSource.getRepository(Order);

      const [orders, totalOrders] = await orderRepo
        .createQueryBuilder("orders")
        .leftJoinAndSelect("orders.orderItem", "orderItem")
        .leftJoinAndSelect("orders.user", "users")
        .orderBy("orders.id", "ASC")
        .skip((page - 1) * limit)
        .take(limit)
        .getManyAndCount();

      res.status(200).json({
        success: true,
        message: "Returning all orders",
        data: {
          orders,
          totalOrders,
          page,
          totalPages: Math.ceil(totalOrders / limit),
          hasNext: page < Math.ceil(totalOrders / limit),
        },
      });
    } catch (err) {
      next(err);
    }
  };

  /**
   * View single order by ID
   * @param req
   * @param res
   * @param next
   */
  viewOrderById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const orderId = parseInt(req.params.orderId as string);

      if (isNaN(orderId)) {
        return next(new BadRequestError("Invalid Order ID, must be number"));
      }

      const orderRepo = AppDataSource.getRepository(Order);

      const order = await orderRepo.findOne({
        where: { id: orderId },
        relations: ["orderItem", "user"],
      });

      if (!order) {
        return next(new BadRequestError("Order does not exist"));
      }

      res.status(200).json({
        success: true,
        message: "Returning single order",
        data: { order },
      });
    } catch (err) {
      next(err);
    }
  };

  /**
   * Function to Crearte Product (CRUD)
   * @param req
   * @param res
   * @param next
   * @returns
   */
  createProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const {
        name,
        description,
        price,

        stockQuantity,
        subCategoryId,
        attributeOptionIds,
      } = req.body;

      if (!name || !description || !path || !stockQuantity || !subCategoryId) {
        return next(new BadRequestError("All fields are required"));
      }

      const productRepo = AppDataSource.getRepository(Product);
      const subCategoryRepo = AppDataSource.getRepository(SubCategory);
      const attributeOptionsRepo =
        AppDataSource.getRepository(AttributeOptions);

      // check if subCategory exists
      const subCategory = await subCategoryRepo.findOneBy({
        id: subCategoryId,
      });

      if (!subCategory) {
        return next(new BadRequestError("Sub category does not exist"));
      }

      //   check if attreibuteOptions exist, assign them if they do
      let attributeOptions: AttributeOptions[] = [];

      if (attributeOptionIds && attributeOptionIds.length > 0) {
        attributeOptions = await attributeOptionsRepo
          .createQueryBuilder("option")
          .where("option.id IN (:...ids)", { ids: attributeOptionIds })
          .getMany();
      }
      // handling Image upload using Multer
      let imageUrl = "";
      if (req.file) {
        // adjust to reach root IMPORTANT

        // asigning new path
        imageUrl = `uploads/products/${req.file.filename}`;
      }
      if (
        attributeOptionIds &&
        attributeOptions.length !== attributeOptionIds.length
      ) {
        return next(
          new BadRequestError("One or more attreivute optiosn are invalid "),
        );
      }

      const product = productRepo.create({
        name,
        description,
        price,
        imageUrl,
        stockQuantity,
        subCategory,
        attributeOptions,
        createdAt: new Date(),
      });

      await productRepo.save(product);

      res
        .status(200)
        .json({ success: true, message: "Created Product", data: { product } });
    } catch (err) {
      next(err);
    }
  };

  /**
   * Function to soft delete (remove) a product
   * @param req
   * @param res
   * @param next
   * @returns
   */
  removeProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const productId = parseInt(req.params.productId as string);

      const productRepo = AppDataSource.getRepository(Product);

      const product = await productRepo.findOneBy({ id: productId });

      if (!product) {
        return next(new BadRequestError("Product does not exist"));
      }

      await productRepo.softDelete({ id: productId });

      product.deletedAt = new Date();

      res
        .status(200)
        .json({ success: true, message: "Removed Product", data: { product } });
    } catch (err) {
      next(err);
    }
  };

  /**
   * Update product
   * @param req
   * @param res
   * @param next
   * @returns
   */
  updateProduct = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const productId = parseInt(req.params.productId as string);
      const {
        name,
        description,
        price,
        stockQuantity,
        subCategoryId,
        attributeOptionIds,
        restore,
      } = req.body;

      const productRepo = AppDataSource.getRepository(Product);
      const subCategoryRepo = AppDataSource.getRepository(SubCategory);
      const attributeOptionsRepo =
        AppDataSource.getRepository(AttributeOptions);

      const product = await productRepo.findOne({
        where: { id: productId },
        relations: ["attributeOptions"],
        withDeleted: true, // in case product has to be undeleted
      });

      if (!product) {
        return next(new BadRequestError("Product does not exist"));
      }

      // handling Image upload using Multer
      if (req.file) {
        if (product.imageUrl) {
          // adjust to reach root IMPORTANT
          const oldFileName = path.basename(product.imageUrl);
          const oldFilePath = path.join(
            __dirname,
            "..",
            "..",
            "uploads",
            "products",
            oldFileName,
          );
          try {
            console.log("Trying old fole");
            if (fs.existsSync(oldFilePath)) {
              console.log("Should try here i guess");
              fs.unlinkSync(oldFilePath);
            } else {
              console.log("Old file not found deleting");
            }
          } catch (err) {
            console.log("Error delting old file", err);
            // return next(new BadRequestError("Error deleting old file"));
          }
        }
        // asigning new path
        product.imageUrl = `uploads/products/${req.file.filename}`;
      }

      // Check if sub category exists
      if (subCategoryId) {
        const subCategory = await subCategoryRepo.findOneBy({
          id: subCategoryId,
        });

        if (!subCategory) {
          return next(new BadRequestError("Sub category does not exist"));
        }

        // perform update
        product.subCategory = subCategory;
      }

      // check if attributeOptions exist and assign them

      if (attributeOptionIds) {
        // Multipart often strings arrays; parse if necessary
        const ids =
          typeof attributeOptionIds === "string"
            ? JSON.parse(attributeOptionIds)
            : attributeOptionIds;

        const attributeOptions = await attributeOptionsRepo
          .createQueryBuilder("option")
          .where("option.id IN (:...ids)", { ids })
          .getMany();

        if (attributeOptions.length !== ids.length) {
          return next(
            new BadRequestError("One or more attribute options are invalid"),
          );
        }
        // perform update
        product.attributeOptions = attributeOptions;
      }

      // Perform updates
      //   "undelete" an item
      if (product.deletedAt && restore === "true") {
        await productRepo.recover(product);
      }

      // other generic updates
      product.name = name ?? product.name;
      product.description = description ?? product.description;
      product.price = price ?? product.price;
      product.stockQuantity = stockQuantity ?? product.stockQuantity;

      await productRepo.save(product);

      res
        .status(200)
        .json({ success: true, message: "Product updated", data: { product } });
    } catch (err) {
      next(err);
    }
  };
}

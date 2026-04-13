import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../data.source";
import { Order, OrderStatus } from "../entities/Order";
import { CartItem } from "../entities/CartItem";
import { OrderItem } from "../entities/OrderItem";
import { BadRequestError } from "../utils/ErrorTypes.util";
import { Product } from "../entities/Product";
import { EntityManager } from "typeorm";

export class OrderController {
  private paymentOptions = ["DEBITCARD", "CREDITCARD", "COD", "BANKTRANSFER"];
  private orderRepo = AppDataSource.getRepository(Order);
  /**
   * Helper function to create a new OrderItem and decrement stock quantity, used in placeCartOrder and buyNow
   * @param manager
   * @param order
   * @param items
   */
  private async processOrderItems(
    manager: EntityManager,
    order: Order,
    items: { productId: number; quantity: number }[],
  ) {
    const orderItems: OrderItem[] = [];

    for (const item of items) {
      const product = await manager.findOne(Product, {
        where: { id: item.productId },
        // lock: { mode: "pessimistic_write" },
      });

      if (!product || product.stockQuantity < item.quantity) {
        throw new BadRequestError(`Not enough stock for ${product?.name} `);
      }
      const orderItem = manager.create(OrderItem, {
        quantity: item.quantity,
        priceAtPurchase: product.price,
        product: { id: product.id },
        order: { id: order.id },
      });

      orderItems.push(orderItem);

      await manager.decrement(
        Product,
        { id: product.id },
        "stockQuantity",
        item.quantity,
      );
    }

    await manager.save(OrderItem, orderItems);
  }

  /**
   * Function to place order directly from cart
   * @param req
   * @param res
   * @param next
   */
  placeCartOrder = async (req: Request, res: Response, next: NextFunction) => {
    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const userId = req.user?.id;
      const { paymentMethod } = req.body;

      if (!paymentMethod) {
        throw new BadRequestError("Payment method needed");
      }

      if (!this.paymentOptions.includes(paymentMethod)) {
        throw new BadRequestError("Invalid Payment method");
      }

      const cartItems = await queryRunner.manager.find(CartItem, {
        where: { user: { id: userId } },
        relations: ["product"],
      });

      if (!cartItems.length) {
        throw new BadRequestError("Cart is empty");
      }

      const subTotal = Number(
        cartItems
          .reduce((acc, current) => {
            return acc + Number(current.product.price) * current.itemQuantity;
          }, 0)
          .toFixed(2),
      );

      const newOrder = queryRunner.manager.create(Order, {
        paymentMethod,
        createdAt: new Date(),
        subTotal,
        status: OrderStatus.PENDING,
        user: { id: userId },
      });

      const saveOrder = await queryRunner.manager.save(newOrder);

      const itemsToProcess = cartItems.map((item) => ({
        productId: item.product.id,
        quantity: item.itemQuantity,
      }));

      await this.processOrderItems(
        queryRunner.manager,
        saveOrder,
        itemsToProcess,
      );

      await queryRunner.manager.delete(CartItem, { user: { id: userId } });

      await queryRunner.commitTransaction();

      res.status(200).json({
        success: true,
        message: "Order from cart placed succesfully",
        data: { order: saveOrder },
      });
    } catch (err) {
      await queryRunner.rollbackTransaction();
      next(err);
    } finally {
      await queryRunner.release();
    }
  };

  /**
   * Function to buy an item without adding it to the cart
   * @param req
   * @param res
   * @param next
   */
  buyNow = async (req: Request, res: Response, next: NextFunction) => {
    const queryManager = AppDataSource.createQueryRunner();
    await queryManager.connect();
    await queryManager.startTransaction();
    try {
      const userId = req.user?.id;
      const { itemId, itemQty, paymentMethod } = req.body;

      if (!itemId || !itemQty || !paymentMethod) {
        throw new BadRequestError("Fields missing");
      }

      if (itemQty <= 0) {
        throw new BadRequestError("Item Quantity cannot be negative");
      }

      if (!this.paymentOptions.includes(paymentMethod)) {
        throw new BadRequestError("Invalid Payment method");
      }

      const product = await queryManager.manager.findOne(Product, {
        where: { id: itemId },
      });
      if (!product) {
        throw new BadRequestError("Product does not exist");
      }

      const subTotal = Number(product?.price) * itemQty;

      const newOrder = queryManager.manager.create(Order, {
        paymentMethod,
        createdAt: new Date(),
        subTotal,
        status: OrderStatus.PENDING,
        user: { id: userId },
      });

      const saveOrder = await queryManager.manager.save(newOrder);

      await this.processOrderItems(queryManager.manager, saveOrder, [
        {
          productId: itemId,
          quantity: itemQty,
        },
      ]);

      await queryManager.commitTransaction();

      res.status(200).json({
        success: true,
        message: "Single order placed succesfully",
        data: { order: saveOrder },
      });
    } catch (err) {
      await queryManager.rollbackTransaction();
      next(err);
    } finally {
      await queryManager.release();
    }
  };

  /**
   * Function to cancel orders, marks orders as cancelled and restores stock
   * @param req
   * @param res
   * @param next
   */
  cancelOrder = async (req: Request, res: Response, next: NextFunction) => {
    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const userId = req.user?.id;
      const orderId = parseInt(req.params.orderId as string);

      if (isNaN(orderId)) {
        return next(new BadRequestError("Invalid or missing orderId"));
      }

      const order = await queryRunner.manager.findOne(Order, {
        where: { user: { id: userId }, id: orderId },
        relations: ["orderItem", "orderItem.product"],
        // lock: { mode: "pessimistic_write" },
      });

      if (!order) {
        throw new BadRequestError("Order does not exist");
      }

      if (order.status !== OrderStatus.PENDING) {
        throw new BadRequestError(
          `Cannot cancel order that is ${order.status}`,
        );
      }

      for (const item of order.orderItem) {
        // restore stock
        await queryRunner.manager.increment(
          Product,
          { id: item.product.id },
          "stockQuantity",
          item.quantity,
        );
      }

      await queryRunner.manager.update(
        Order,
        { id: order.id },
        { status: OrderStatus.CANCELLED },
      );

      await queryRunner.commitTransaction();

      res
        .status(200)
        .json({ success: true, message: "Order cancelled", data: { order } });
    } catch (err) {
      await queryRunner.rollbackTransaction();
      next(err);
    } finally {
      await queryRunner.release();
    }
  };

  /**
   * Function to simulate payment, marks orders as paid
   * @param req
   * @param res
   * @param next
   * @returns
   */
  payOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;
      const orderId = parseInt(req.params.orderId as string);

      if (isNaN(orderId)) {
        return next(new BadRequestError("Missing or invalid orderId"));
      }

      const order = await this.orderRepo.findOne({
        where: { user: { id: userId }, id: orderId },
      });

      if (!order) {
        return next(new BadRequestError("Order does not exist"));
      }

      if (order?.status !== OrderStatus.PENDING) {
        return next(
          new BadRequestError(`Cannot pay for order that is: ${order?.status}`),
        );
      }

      // payment api simulated using delay
      await new Promise((resolve) => {
        setTimeout(resolve, 5000);
      });

      order.status = OrderStatus.PAID;
      await this.orderRepo.save(order);

      res.status(200).json({
        success: true,
        message: "Order paid for",
        data: { order },
      });
    } catch (err) {
      next(err);
    }
  };

  /**
   * Get order history for current user
   * @param req
   * @param res
   * @param next
   * @returns
   */
  getOrderHistory = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userId = req.user?.id;

      const orders = await this.orderRepo.find({
        where: { user: { id: userId } },
        order: { createdAt: "DESC" },
        relations: ["orderItem", "orderItem.product"],
      });

      res.status(200).json({
        success: true,
        message: "Order history for current user",
        data: { orders },
      });
    } catch (err) {
      next(err);
    }
  };

  /**
   * get order by ID for current user
   * @param req
   * @param res
   * @param next
   * @returns
   */
  getOrderHistoryById = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const userId = req.user?.id;
      const orderId = parseInt(req.params.orderId as string);

      if (isNaN(orderId)) {
        return next(new BadRequestError("Invalid order id, must be a number"));
      }

      const order = await this.orderRepo.findOne({
        where: { user: { id: userId }, id: orderId },
        relations: ["orderItem", "orderItem.product"],
      });

      if (!order) {
        return next(new BadRequestError("Order does not exist with that ID"));
      }

      res.status(200).json({
        success: true,
        message: "Returning order based on ID",
        data: { order },
      });
    } catch (err) {
      next(err);
    }
  };
}

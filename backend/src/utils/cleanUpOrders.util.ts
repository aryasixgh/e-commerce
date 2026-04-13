import { NextFunction, Request, Response } from "express";
import { AppDataSource } from "../data.source";
import { Order, OrderStatus } from "../entities/Order";
import { LessThan } from "typeorm";
import { Product } from "../entities/Product";
import { QueryExpressionMap } from "typeorm/query-builder/QueryExpressionMap";

export async function cleanUpOrder() {
  const queryRunner = AppDataSource.createQueryRunner();
  await queryRunner.connect();
  await queryRunner.startTransaction();

  try {
    const expiryTime = new Date(Date.now() - 15 * 60 * 1000);

    const expiredOrders = await queryRunner.manager.find(Order, {
      where: { status: OrderStatus.PENDING, createdAt: LessThan(expiryTime) },
      relations: ["orderItem", "orderItem.product"],
    });

    for (const order of expiredOrders) {
      for (const item of order.orderItem) {
        await queryRunner.manager.increment(
          Product,
          { id: item.product.id },
          "stockQuantity",
          item.quantity,
        );
      }

      order.status = OrderStatus.EXPIRED;
      await queryRunner.manager.save(order);
    }

    await queryRunner.commitTransaction();
  } catch (err) {
    await queryRunner.rollbackTransaction();
    console.log("Rollback failed");
  } finally {
    await queryRunner.release();
  }
}

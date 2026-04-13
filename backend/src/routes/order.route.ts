import { Router } from "express";
import { OrderController } from "../controllers/Order.controller";
import { authorize, isAuth } from "../middleware/auth.middleware";
import { UserRole } from "../entities/User";

const orderController = new OrderController();

const OrderRouter = Router();

/**
 * Place / Cancel order routes
 */
OrderRouter.post(
  "/cart-checkout",
  isAuth,
  authorize([UserRole.CUSTOMER]),
  orderController.placeCartOrder,
);

OrderRouter.post(
  "/buy-now",
  isAuth,
  authorize([UserRole.CUSTOMER]),
  orderController.buyNow,
);

OrderRouter.patch(
  "/cancel/:orderId",
  isAuth,
  authorize([UserRole.CUSTOMER]),
  orderController.cancelOrder,
);

/**
 * Mock payment flow
 */

OrderRouter.patch(
  "/pay/:orderId",
  isAuth,
  authorize([UserRole.CUSTOMER]),
  orderController.payOrder,
);

/**
 * Order history routes
 */
OrderRouter.get(
  "/history",
  isAuth,
  authorize([UserRole.CUSTOMER]),
  orderController.getOrderHistory,
);

OrderRouter.get(
  "/history/:orderId",
  isAuth,
  authorize([UserRole.CUSTOMER]),
  orderController.getOrderHistoryById,
);
export default OrderRouter;

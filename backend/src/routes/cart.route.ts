import { Router } from "express";
import { CartController } from "../controllers/Cart.controller";
import { authorize, isAuth } from "../middleware/auth.middleware";
import { UserRole } from "../entities/User";

const cartController = new CartController();

const CartRouter = Router();

CartRouter.get(
  "/get",
  isAuth,
  authorize([UserRole.CUSTOMER]),
  cartController.getCart,
);

CartRouter.post(
  "/add",
  isAuth,
  authorize([UserRole.CUSTOMER]),
  cartController.addItemToCart,
);

CartRouter.patch(
  "/reduce/:cartId",
  isAuth,
  authorize([UserRole.CUSTOMER]),
  cartController.reduceItemFromCart,
);

CartRouter.delete(
  "/remove/:cartId",
  isAuth,
  authorize([UserRole.CUSTOMER]),
  cartController.removeItemFromCart,
);

export default CartRouter;

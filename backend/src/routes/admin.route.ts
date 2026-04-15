import { Router } from "express";
import { authorize, isAuth } from "../middleware/auth.middleware";
import { AdminController } from "../controllers/Admin.controller";
import { UserRole } from "../entities/User";
import { upload } from "../middleware/upload.middleware";

const AdminRouter = Router();

const adminController = new AdminController();

/**
 * User management
 */
AdminRouter.get(
  "/get-user",
  isAuth,
  authorize([UserRole.ADMIN]),
  adminController.getUsers,
);
AdminRouter.get(
  "/get-user/:userId",
  isAuth,
  authorize([UserRole.ADMIN]),
  adminController.getUserById,
);
AdminRouter.post(
  "/lock/:userId",
  isAuth,
  authorize([UserRole.ADMIN]),
  adminController.lockUser,
);
AdminRouter.post(
  "/unlock/:userId",
  isAuth,
  authorize([UserRole.ADMIN]),
  adminController.unlockUser,
);

/**
 * Order viewing
 */
AdminRouter.get(
  "/view-order",
  isAuth,
  authorize([UserRole.ADMIN]),
  adminController.viewAllOrders,
);
AdminRouter.get(
  "/view-order/:orderId",
  isAuth,
  authorize([UserRole.ADMIN]),
  adminController.viewOrderById,
);

/**
 * CRUD for products
 */
AdminRouter.post(
  "/create-product",
  isAuth,
  authorize([UserRole.ADMIN]),
  upload.single("image"),
  adminController.createProduct,
);
AdminRouter.delete(
  "/remove-product/:productId",
  isAuth,
  authorize([UserRole.ADMIN]),
  adminController.removeProduct,
);
AdminRouter.patch(
  "/update-product/:productId",
  isAuth,
  authorize([UserRole.ADMIN]),
  upload.single("image"),
  adminController.updateProduct,
);

export default AdminRouter;

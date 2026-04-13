import { Router } from "express";
import { isAuth, isUserAccountLocked } from "../middleware/auth.middleware";
import { AuthController } from "../controllers/Auth.controller";

const AuthRouter = Router();

const authController = new AuthController();

/**
 * Login/Register/logout flow
 */
AuthRouter.post("/register", authController.register);
AuthRouter.post("/login", isUserAccountLocked, authController.login);
AuthRouter.post("/logout", isAuth, authController.logout);
AuthRouter.get("/get-user", isAuth, authController.getUser);

/**
 * Forgot password flow
 */
AuthRouter.post("/forgot-password", authController.forgotPassword);
AuthRouter.post("/reset-password", authController.resetPassword);

export default AuthRouter;

import { NextFunction, Response, Request } from "express";
import {
  BadRequestError,
  ForbiddenError,
  UnauthorizedError,
} from "../utils/ErrorTypes.util";
import passport, { session } from "passport";
import { AppError } from "../utils/AppError.util";
import { User } from "../entities/User";
import { sessionStore } from "../utils/SessionStore.util";
import { AppDataSource } from "../data.source";

/**
 * Token verification function
 * @param req
 * @param res
 * @param next
 */
export const isAuth = (req: Request, res: Response, next: NextFunction) => {
  passport.authenticate(
    "jwt",
    { session: false },
    (
      err: AppError,
      user: (User & { jti: string }) | false,
      info: { message: string },
    ) => {
      if (err) {
        return next(err);
      }

      if (!user) {
        const message = info?.message || "Unauthorized Session";
        return next(new UnauthorizedError(message));
      }

      if (user.isLocked || !sessionStore.get(user.jti)) {
        return next(
          new UnauthorizedError("User account is locked contact Admin"),
        );
      }
      req.user = user;
      next();
    },
  )(req, res, next);
};

/**
 * Middleware to pass the role only, does not return an error
 * @param req
 * @param res
 * @param next
 */
export const passRole = (req: Request, res: Response, next: NextFunction) => {
  passport.authenticate(
    "jwt",
    { session: false },
    (
      err: AppError,
      user: (User & { jti: string }) | false,
      info: { message: string },
    ) => {
      if (err) {
        return next(err);
      }

      if (!user) {
        return next();
      }

      req.user = user;
      next();
    },
  )(req, res, next);
};
/**
 * Middleware to check if an account is locked before logging in
 * @param req
 * @param res
 * @param next
 * @returns
 */

export const isUserAccountLocked = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { email } = req.body;
  const userRepo = AppDataSource.getRepository(User);
  const user = await userRepo.findOneBy({ email: email.toLocaleLowerCase() });
  if (user?.isLocked) {
    return next(new UnauthorizedError("User account is locked"));
  }
  next();
};

/**
 * Role Guard
 * @param allowedRoles
 * @returns
 */
export const authorize = (allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new ForbiddenError("User not authenticated"));
    }

    if (!allowedRoles.includes(req.user?.role)) {
      return next(
        new ForbiddenError("You do not have permission to perform this action"),
      );
    }
    next();
  };
};

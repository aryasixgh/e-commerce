import { NextFunction } from "express";
import { Response, Request } from "express";
import { AppDataSource } from "../data.source";
import { User } from "../entities/User";
import { hashPassword, verifyPassword } from "../utils/password.util";
import { AppError } from "../utils/AppError.util";
import { BadRequestError, UnauthorizedError } from "../utils/ErrorTypes.util";
import passport from "passport";
import "../middleware/passport.middleware";
import { sessionStore } from "../utils/SessionStore.util";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { COOKIE_NAME, JWT_SECRET } from "../middleware/passport.middleware";
import { REPLCommand } from "node:repl";

/**
 * Map to store OTPs
 */
const otpStore = new Map<string, { code: string; expiresAt: Date }>();

export class AuthController {
  /**
   * Function to register users
   * @param {Request, Response}
   */
  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email, password } = req.body;

      if (!name || !email || !password) {
        return next(new BadRequestError("Details missing"));
      }

      if (name.length < 3) {
        return next(new BadRequestError("Name must be longer"));
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(email)) {
        return next(new BadRequestError("Invalid email ID"));
      }

      if (
        password.length <= 8 ||
        !/[A-Z]/.test(password) ||
        !/[0-9]/.test(password) ||
        !/[!@#$%^&*]/.test(password)
      ) {
        return next(new BadRequestError("Enter stronger password"));
      }

      const userRepo = AppDataSource.getRepository(User);

      const existing = await userRepo.findOneBy({
        email: email.toLocaleLowerCase(),
      });

      if (existing) {
        return next(new BadRequestError("Account already exists"));
      }

      const user = userRepo.create({
        name: name,
        email: email.toLocaleLowerCase(),
        passwordHash: await hashPassword(password),
      });

      await userRepo.save(user);

      res
        .status(200)
        .json({ success: true, message: "User registerd Successfully" });
    } catch (err) {
      next(err);
    }
  };

  /**
   * Login user
   * @param req
   * @param res
   * @param next
   */
  login = async (req: Request, res: Response, next: NextFunction) => {
    passport.authenticate(
      "local",
      { session: false },
      (err: AppError, user: User | false, info: { message: string }) => {
        if (err) {
          return next(err);
        }
        if (!user) {
          const message = info?.message || "Login Failed";
          return next(new BadRequestError(message));
        }
        const jti = uuidv4();
        const token = jwt.sign({ sub: user.id, jti }, JWT_SECRET, {
          expiresIn: "7d",
        });

        sessionStore.create(jti, {
          userId: user.id,
          username: user.name,
          createdAt: new Date(),
          userAgent: req.headers["user-agent"] || "Unknown",
          ip: req.ip || "Unknown",
        });

        res.cookie(COOKIE_NAME, token, {
          httpOnly: true,
          sameSite: "strict",
          maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.status(200).json({
          success: true,
          message: "User logged in successfully",
          data: { user, token },
        });
      },
    )(req, res, next);
  };

  /**
   * Returns user object
   * @param req
   * @param res
   * @param next
   */
  getUser = async (req: Request, res: Response, next: NextFunction) => {
    const userId = req.user?.id;
    const userRepo = AppDataSource.getRepository(User);

    const user = await userRepo.findOneBy({ id: userId });

    res.status(200).json({ success: true, message: "Returning user", user });
  };

  /**
   * log out user
   * @param req
   * @param res
   * @param next
   * @returns
   */
  logout = async (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as User & { jti: string };
    if (!user) {
      return next(new BadRequestError("User does not exist"));
    }
    sessionStore.delete(user.jti);
    res.clearCookie(COOKIE_NAME);
    res.status(200).json({ success: true, message: "User logged out" });
  };

  forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
    const { email } = req.body;
    if (!email) {
      return next(new BadRequestError("Email missing"));
    }
    const userRepo = AppDataSource.getRepository(User);

    const exists = await userRepo.findOneBy({
      email: email.toLocaleLowerCase(),
    });

    if (!exists) {
      return next(new BadRequestError("Account does not exist"));
    }
    const code = Math.floor(100000 + Math.random() * 900000).toString();

    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    otpStore.set(email.toLocaleLowerCase(), {
      code,
      expiresAt,
    });

    res.status(200).json({
      success: true,
      message: "expires in 10 minutes",
      data: { otp: code },
    });
  };

  resetPassword = async (req: Request, res: Response, next: NextFunction) => {
    const { otp, email, password, confirmPassword } = req.body;

    if (!otp || !email || !password || !confirmPassword) {
      return next(new BadRequestError("Missing fields"));
    }

    if (
      password.length <= 8 ||
      !/[A-Z]/.test(password) ||
      !/[0-9]/.test(password) ||
      !/[!@#$%^&*]/.test(password)
    ) {
      return next(new BadRequestError("Enter stronger password"));
    }

    const entry = otpStore.get(email.toLocaleLowerCase());
    if (!entry || otp !== entry.code) {
      return next(new UnauthorizedError("Invalid OTP"));
    }

    if (entry.expiresAt < new Date()) {
      return next(new UnauthorizedError("OTP expired"));
    }

    if (password !== confirmPassword) {
      return next(new UnauthorizedError("Password mismatch"));
    }

    const userRepo = AppDataSource.getRepository(User);

    const user = await userRepo
      .createQueryBuilder("user")
      .addSelect("user.passwordHash")
      .where("user.email = :email", { email: email.toLocaleLowerCase() })
      .getOne();

    if (!user) {
      return next(new UnauthorizedError("User does not exist"));
    }

    if (await verifyPassword(password, user.passwordHash)) {
      return next(new UnauthorizedError("New Password cannot be old password"));
    }

    otpStore.delete(email.toLocaleLowerCase());

    user.passwordHash = await hashPassword(password);
    await userRepo.save(user);

    res
      .status(200)
      .json({ success: true, message: "Password changed successfully" });
  };
}

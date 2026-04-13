import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JwtStrategy } from "passport-jwt";
import { AppDataSource } from "../data.source";
import { User } from "../entities/User";
import { verifyPassword } from "../utils/password.util";
import { Request } from "express";
import { sessionStore as sessionStoreUtil } from "../utils/SessionStore.util";

export const JWT_SECRET = process.env.JWT_SECRET || "change-me-in-production";
export const COOKIE_NAME = "token";

const cookieExctractor = (req: Request): string | null => {
  return req?.cookies?.[COOKIE_NAME] ?? null;
};

/**
 * Passport strategy for login using local credentials form User Entity table
 */
passport.use(
  new LocalStrategy(
    { usernameField: "email", passwordField: "password" },
    async (email: string, password: string, done) => {
      try {
        const userRepo = AppDataSource.getRepository(User);

        const user = await userRepo
          .createQueryBuilder("user")
          .addSelect("user.passwordHash")
          .where("user.email = :email", { email: email.toLocaleLowerCase() })
          .getOne();

        if (!user || !(await verifyPassword(password, user.passwordHash))) {
          return done(null, false, { message: "Invalid Credentials" });
        }

        // delete passwordHash before forwarding
        delete (user as Partial<User>).passwordHash;

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    },
  ),
);

/**
 * Passport strategy for extraction of token from request?
 */
passport.use(
  new JwtStrategy(
    { jwtFromRequest: cookieExctractor, secretOrKey: JWT_SECRET },
    async (payload: { sub: number; jti: string }, done) => {
      try {
        const session = sessionStoreUtil.get(payload.jti);

        if (!session) {
          return done(null, false);
        }

        const userRepo = AppDataSource.getRepository(User);

        const user = await userRepo.findOneBy({ id: payload.sub });

        if (!user) {
          return done(null, false);
        }

        return done(null, { ...user, jti: payload.jti });
      } catch (err) {
        return done(err, false);
      }
    },
  ),
);

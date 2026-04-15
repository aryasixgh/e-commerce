import express, { NextFunction, Request, Response } from "express";
import { AppDataSource } from "./data.source";
import session from "express-session";
import passport from "passport";
import { errorHandler } from "./middleware/errorHandler.middleware";
import AuthRouter from "./routes/auth.route";
import AdminRouter from "./routes/admin.route";
import { seedAdmin } from "./utils/seed.util";
import cookieParser from "cookie-parser";
import { initCronJobs } from "./cron";
import CartRouter from "./routes/cart.route";
import OrderRouter from "./routes/order.route";
import ProductRouter from "./routes/product.route";
import TaxonomyRouter from "./routes/taxonomy.route";
import AttributeRouter from "./routes/attribute.route";
import path from "path";

async function main() {
  const app = express();
  await AppDataSource.initialize();
  console.log("Database initialized");

  await seedAdmin(AppDataSource);

  app.use(express.json());
  app.use(cookieParser());

  // cron jobs
  initCronJobs();

  //multer init
  app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

  // session init
  app.use(
    session({
      secret: "super-secret-key",
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true, // Prevents XSS
        sameSite: "strict", // Prevents CSRF
        maxAge: 1000 * 60 * 60, // 1 hour
      },
    }),
  );

  // passport init
  app.use(passport.initialize());
  app.use(passport.session());

  const angularDistPath = path.join(__dirname, "public", "frontend", "browser");

  app.use(express.static(angularDistPath));

  // app.get("/*", (req, res) => {
  //   res.sendFile(path.join(angularDistPath, "index.html"));
  // });

  // routes
  app.use("/api/auth", AuthRouter);
  app.use("/api/admin", AdminRouter);
  app.use("/api/cart", CartRouter);
  app.use("/api/order", OrderRouter);
  app.use("/api/product", ProductRouter);
  app.use("/api/taxonomy", TaxonomyRouter);
  app.use("/api/attribute", AttributeRouter);

  //error handler
  // 404
  //   app.all("*", (req: Request, res: Response, next: NextFunction) => {
  //     next(new NotFoundError(`Can't find ${req}`));
  //   });

  app.use(errorHandler);

  app.listen(3000, () => {
    console.log("Listening on http://localhost:3000");
  });
}

try {
  main();
} catch (err) {
  console.log("Error Starting server: ", err);
  process.exit(1);
}

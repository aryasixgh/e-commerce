import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import { SnakeNamingStrategy } from "typeorm-naming-strategies";
dotenv.config();

export const AppDataSource = new DataSource({
  type: process.env.DB_TYPE as "better-sqlite3",
  database: process.env.DB_DATABASE ?? "database.db",
  synchronize: process.env.DB_SYNCHRONIZE === "true", // we will use migrations - so no need (false in production, true in development, as it drops tables on true)
  logging: process.env.DB_LOGGIN === "true",
  entities: ["src/entities/**/*.ts"],
  migrations: ["src/migration/*.ts"],
  namingStrategy: new SnakeNamingStrategy(),
});

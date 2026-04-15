import { DataSource } from "typeorm";
import * as dotenv from "dotenv";
import { SnakeNamingStrategy } from "typeorm-naming-strategies";
import path from "path";
dotenv.config();

export const AppDataSource = new DataSource({
  type: process.env.DB_TYPE as "better-sqlite3",
  database: process.env.DB_DATABASE ?? "database.db",
  synchronize: process.env.DB_SYNCHRONIZE === "true", // we will use migrations - so no need (false in production, true in development, as it drops tables on true)
  logging: process.env.DB_LOGGIN === "true",
  entities: [path.join(__dirname, "entities", "**", "*.{ts,js}")],
  migrations: [path.join(__dirname, "migration", "**", "*.{ts,js}")],
  namingStrategy: new SnakeNamingStrategy(),
});

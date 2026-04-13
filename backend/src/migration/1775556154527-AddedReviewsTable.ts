import { MigrationInterface, QueryRunner } from "typeorm";

export class AddedReviewsTable1775556154527 implements MigrationInterface {
    name = 'AddedReviewsTable1775556154527'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "reviews" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "date_added" date NOT NULL, "rating" integer NOT NULL, "description" varchar NOT NULL, "product_id" integer, CONSTRAINT "CHK_b791f9f74fc27671cf4f0fc254" CHECK ("rating" > 0), CONSTRAINT "CHK_1146291a7d87ce7043dd112cbb" CHECK ("rating" <= 5))`);
        await queryRunner.query(`CREATE TABLE "temporary_order" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "payment_method" varchar CHECK( "payment_method" IN ('CREDITCARD','DEBITCARD','COD','BANKTRANSFER') ) NOT NULL DEFAULT ('CREDITCARD'), "created_at" date NOT NULL, "sub_total" decimal(10,2) NOT NULL, "status" varchar CHECK( "status" IN ('PENDING','PAID','SHIPPED','DELIVERED','CANCELLED','REFUNDED') ) NOT NULL DEFAULT ('PENDING'), "user_id" integer)`);
        await queryRunner.query(`INSERT INTO "temporary_order"("id", "payment_method", "created_at", "sub_total", "status") SELECT "id", "payment_method", "created_at", "sub_total", "status" FROM "order"`);
        await queryRunner.query(`DROP TABLE "order"`);
        await queryRunner.query(`ALTER TABLE "temporary_order" RENAME TO "order"`);
        await queryRunner.query(`CREATE TABLE "temporary_order" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "payment_method" varchar CHECK( "payment_method" IN ('CREDITCARD','DEBITCARD','COD','BANKTRANSFER') ) NOT NULL DEFAULT ('CREDITCARD'), "created_at" date NOT NULL, "sub_total" decimal(10,2) NOT NULL, "status" varchar CHECK( "status" IN ('PENDING','PAID','SHIPPED','DELIVERED','CANCELLED','REFUNDED','EXPIRED') ) NOT NULL DEFAULT ('PENDING'), "user_id" integer)`);
        await queryRunner.query(`INSERT INTO "temporary_order"("id", "payment_method", "created_at", "sub_total", "status", "user_id") SELECT "id", "payment_method", "created_at", "sub_total", "status", "user_id" FROM "order"`);
        await queryRunner.query(`DROP TABLE "order"`);
        await queryRunner.query(`ALTER TABLE "temporary_order" RENAME TO "order"`);
        await queryRunner.query(`CREATE TABLE "temporary_order" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "payment_method" varchar CHECK( "payment_method" IN ('CREDITCARD','DEBITCARD','COD','BANKTRANSFER') ) NOT NULL DEFAULT ('CREDITCARD'), "created_at" date NOT NULL, "sub_total" decimal(10,2) NOT NULL, "status" varchar CHECK( "status" IN ('PENDING','PAID','SHIPPED','DELIVERED','CANCELLED','REFUNDED','EXPIRED') ) NOT NULL DEFAULT ('PENDING'), "user_id" integer, CONSTRAINT "FK_199e32a02ddc0f47cd93181d8fd" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_order"("id", "payment_method", "created_at", "sub_total", "status", "user_id") SELECT "id", "payment_method", "created_at", "sub_total", "status", "user_id" FROM "order"`);
        await queryRunner.query(`DROP TABLE "order"`);
        await queryRunner.query(`ALTER TABLE "temporary_order" RENAME TO "order"`);
        await queryRunner.query(`CREATE TABLE "temporary_reviews" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "date_added" date NOT NULL, "rating" integer NOT NULL, "description" varchar NOT NULL, "product_id" integer, CONSTRAINT "CHK_b791f9f74fc27671cf4f0fc254" CHECK ("rating" > 0), CONSTRAINT "CHK_1146291a7d87ce7043dd112cbb" CHECK ("rating" <= 5), CONSTRAINT "FK_9482e9567d8dcc2bc615981ef44" FOREIGN KEY ("product_id") REFERENCES "product" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_reviews"("id", "date_added", "rating", "description", "product_id") SELECT "id", "date_added", "rating", "description", "product_id" FROM "reviews"`);
        await queryRunner.query(`DROP TABLE "reviews"`);
        await queryRunner.query(`ALTER TABLE "temporary_reviews" RENAME TO "reviews"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "reviews" RENAME TO "temporary_reviews"`);
        await queryRunner.query(`CREATE TABLE "reviews" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "date_added" date NOT NULL, "rating" integer NOT NULL, "description" varchar NOT NULL, "product_id" integer, CONSTRAINT "CHK_b791f9f74fc27671cf4f0fc254" CHECK ("rating" > 0), CONSTRAINT "CHK_1146291a7d87ce7043dd112cbb" CHECK ("rating" <= 5))`);
        await queryRunner.query(`INSERT INTO "reviews"("id", "date_added", "rating", "description", "product_id") SELECT "id", "date_added", "rating", "description", "product_id" FROM "temporary_reviews"`);
        await queryRunner.query(`DROP TABLE "temporary_reviews"`);
        await queryRunner.query(`ALTER TABLE "order" RENAME TO "temporary_order"`);
        await queryRunner.query(`CREATE TABLE "order" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "payment_method" varchar CHECK( "payment_method" IN ('CREDITCARD','DEBITCARD','COD','BANKTRANSFER') ) NOT NULL DEFAULT ('CREDITCARD'), "created_at" date NOT NULL, "sub_total" decimal(10,2) NOT NULL, "status" varchar CHECK( "status" IN ('PENDING','PAID','SHIPPED','DELIVERED','CANCELLED','REFUNDED','EXPIRED') ) NOT NULL DEFAULT ('PENDING'), "user_id" integer)`);
        await queryRunner.query(`INSERT INTO "order"("id", "payment_method", "created_at", "sub_total", "status", "user_id") SELECT "id", "payment_method", "created_at", "sub_total", "status", "user_id" FROM "temporary_order"`);
        await queryRunner.query(`DROP TABLE "temporary_order"`);
        await queryRunner.query(`ALTER TABLE "order" RENAME TO "temporary_order"`);
        await queryRunner.query(`CREATE TABLE "order" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "payment_method" varchar CHECK( "payment_method" IN ('CREDITCARD','DEBITCARD','COD','BANKTRANSFER') ) NOT NULL DEFAULT ('CREDITCARD'), "created_at" date NOT NULL, "sub_total" decimal(10,2) NOT NULL, "status" varchar CHECK( "status" IN ('PENDING','PAID','SHIPPED','DELIVERED','CANCELLED','REFUNDED') ) NOT NULL DEFAULT ('PENDING'), "user_id" integer)`);
        await queryRunner.query(`INSERT INTO "order"("id", "payment_method", "created_at", "sub_total", "status", "user_id") SELECT "id", "payment_method", "created_at", "sub_total", "status", "user_id" FROM "temporary_order"`);
        await queryRunner.query(`DROP TABLE "temporary_order"`);
        await queryRunner.query(`ALTER TABLE "order" RENAME TO "temporary_order"`);
        await queryRunner.query(`CREATE TABLE "order" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "payment_method" varchar CHECK( "payment_method" IN ('CREDITCARD','DEBITCARD','COD','BANKTRANSFER') ) NOT NULL DEFAULT ('CREDITCARD'), "created_at" date NOT NULL, "sub_total" decimal(10,2) NOT NULL, "status" varchar CHECK( "status" IN ('PENDING','PAID','SHIPPED','DELIVERED','CANCELLED','REFUNDED') ) NOT NULL DEFAULT ('PENDING'))`);
        await queryRunner.query(`INSERT INTO "order"("id", "payment_method", "created_at", "sub_total", "status") SELECT "id", "payment_method", "created_at", "sub_total", "status" FROM "temporary_order"`);
        await queryRunner.query(`DROP TABLE "temporary_order"`);
        await queryRunner.query(`DROP TABLE "reviews"`);
    }

}

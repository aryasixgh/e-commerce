import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1775209428268 implements MigrationInterface {
    name = 'InitialMigration1775209428268'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "order_item" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "quantity" integer NOT NULL, "price_at_purchase" decimal(10,2) NOT NULL, "product_id" integer, "order_id" integer)`);
        await queryRunner.query(`CREATE TABLE "order" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "payment_method" varchar CHECK( "payment_method" IN ('CREDITCARD','DEBITCARD','COD','BANKTRANSFER') ) NOT NULL DEFAULT ('CREDITCARD'), "created_at" date NOT NULL, "sub_total" decimal(10,2) NOT NULL)`);
        await queryRunner.query(`CREATE TABLE "users" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "email" varchar NOT NULL, "password_hash" varchar NOT NULL, "role" varchar CHECK( "role" IN ('ADMIN','CUSTOMER') ) NOT NULL DEFAULT ('CUSTOMER'), "created_at" datetime NOT NULL DEFAULT (datetime('now')), "is_locked" boolean NOT NULL DEFAULT (0), CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"))`);
        await queryRunner.query(`CREATE TABLE "cart_item" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "item_quantity" integer NOT NULL, "added_on" date NOT NULL, "product_id" integer, "user_id" integer)`);
        await queryRunner.query(`CREATE TABLE "attribute" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL)`);
        await queryRunner.query(`CREATE TABLE "attribute_options" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "value" varchar NOT NULL, "attribute_options" integer)`);
        await queryRunner.query(`CREATE TABLE "product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "price" decimal(10,2) NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "image_url" varchar NOT NULL, "stock_quantity" integer NOT NULL, "deleted" boolean NOT NULL, "sub_category" integer)`);
        await queryRunner.query(`CREATE TABLE "sub_category" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "category_id" integer)`);
        await queryRunner.query(`CREATE TABLE "category" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "type_id" integer)`);
        await queryRunner.query(`CREATE TABLE "type" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL)`);
        await queryRunner.query(`CREATE TABLE "attribute_options_id" ("product_id" integer NOT NULL, "attribute_options_id" integer NOT NULL, PRIMARY KEY ("product_id", "attribute_options_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_1104421bc9291c15e87349085b" ON "attribute_options_id" ("product_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_3e8e0bdd3cbb6e1ccf648eadef" ON "attribute_options_id" ("attribute_options_id") `);
        await queryRunner.query(`CREATE TABLE "temporary_order_item" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "quantity" integer NOT NULL, "price_at_purchase" decimal(10,2) NOT NULL, "product_id" integer, "order_id" integer, CONSTRAINT "FK_5e17c017aa3f5164cb2da5b1c6b" FOREIGN KEY ("product_id") REFERENCES "product" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION, CONSTRAINT "FK_e9674a6053adbaa1057848cddfa" FOREIGN KEY ("order_id") REFERENCES "order" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_order_item"("id", "quantity", "price_at_purchase", "product_id", "order_id") SELECT "id", "quantity", "price_at_purchase", "product_id", "order_id" FROM "order_item"`);
        await queryRunner.query(`DROP TABLE "order_item"`);
        await queryRunner.query(`ALTER TABLE "temporary_order_item" RENAME TO "order_item"`);
        await queryRunner.query(`CREATE TABLE "temporary_cart_item" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "item_quantity" integer NOT NULL, "added_on" date NOT NULL, "product_id" integer, "user_id" integer, CONSTRAINT "FK_67a2e8406e01ffa24ff9026944e" FOREIGN KEY ("product_id") REFERENCES "product" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION, CONSTRAINT "FK_3f1aaffa650d3e443f32459c4c5" FOREIGN KEY ("user_id") REFERENCES "users" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_cart_item"("id", "item_quantity", "added_on", "product_id", "user_id") SELECT "id", "item_quantity", "added_on", "product_id", "user_id" FROM "cart_item"`);
        await queryRunner.query(`DROP TABLE "cart_item"`);
        await queryRunner.query(`ALTER TABLE "temporary_cart_item" RENAME TO "cart_item"`);
        await queryRunner.query(`CREATE TABLE "temporary_attribute_options" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "value" varchar NOT NULL, "attribute_options" integer, CONSTRAINT "FK_4549a2621a6554d3f282c56b028" FOREIGN KEY ("attribute_options") REFERENCES "attribute" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_attribute_options"("id", "value", "attribute_options") SELECT "id", "value", "attribute_options" FROM "attribute_options"`);
        await queryRunner.query(`DROP TABLE "attribute_options"`);
        await queryRunner.query(`ALTER TABLE "temporary_attribute_options" RENAME TO "attribute_options"`);
        await queryRunner.query(`CREATE TABLE "temporary_product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "price" decimal(10,2) NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "image_url" varchar NOT NULL, "stock_quantity" integer NOT NULL, "deleted" boolean NOT NULL, "sub_category" integer, CONSTRAINT "FK_edded6174810019eb9dbe64cb35" FOREIGN KEY ("sub_category") REFERENCES "sub_category" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_product"("id", "price", "name", "description", "image_url", "stock_quantity", "deleted", "sub_category") SELECT "id", "price", "name", "description", "image_url", "stock_quantity", "deleted", "sub_category" FROM "product"`);
        await queryRunner.query(`DROP TABLE "product"`);
        await queryRunner.query(`ALTER TABLE "temporary_product" RENAME TO "product"`);
        await queryRunner.query(`CREATE TABLE "temporary_sub_category" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "category_id" integer, CONSTRAINT "FK_4ec8c495300259f2322760a39fa" FOREIGN KEY ("category_id") REFERENCES "category" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_sub_category"("id", "name", "description", "category_id") SELECT "id", "name", "description", "category_id" FROM "sub_category"`);
        await queryRunner.query(`DROP TABLE "sub_category"`);
        await queryRunner.query(`ALTER TABLE "temporary_sub_category" RENAME TO "sub_category"`);
        await queryRunner.query(`CREATE TABLE "temporary_category" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "type_id" integer, CONSTRAINT "FK_6c2bdfaadc414f95ca862fa5e0b" FOREIGN KEY ("type_id") REFERENCES "type" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_category"("id", "name", "description", "type_id") SELECT "id", "name", "description", "type_id" FROM "category"`);
        await queryRunner.query(`DROP TABLE "category"`);
        await queryRunner.query(`ALTER TABLE "temporary_category" RENAME TO "category"`);
        await queryRunner.query(`DROP INDEX "IDX_1104421bc9291c15e87349085b"`);
        await queryRunner.query(`DROP INDEX "IDX_3e8e0bdd3cbb6e1ccf648eadef"`);
        await queryRunner.query(`CREATE TABLE "temporary_attribute_options_id" ("product_id" integer NOT NULL, "attribute_options_id" integer NOT NULL, CONSTRAINT "FK_1104421bc9291c15e87349085ba" FOREIGN KEY ("product_id") REFERENCES "product" ("id") ON DELETE CASCADE ON UPDATE CASCADE, CONSTRAINT "FK_3e8e0bdd3cbb6e1ccf648eadef4" FOREIGN KEY ("attribute_options_id") REFERENCES "attribute_options" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION, PRIMARY KEY ("product_id", "attribute_options_id"))`);
        await queryRunner.query(`INSERT INTO "temporary_attribute_options_id"("product_id", "attribute_options_id") SELECT "product_id", "attribute_options_id" FROM "attribute_options_id"`);
        await queryRunner.query(`DROP TABLE "attribute_options_id"`);
        await queryRunner.query(`ALTER TABLE "temporary_attribute_options_id" RENAME TO "attribute_options_id"`);
        await queryRunner.query(`CREATE INDEX "IDX_1104421bc9291c15e87349085b" ON "attribute_options_id" ("product_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_3e8e0bdd3cbb6e1ccf648eadef" ON "attribute_options_id" ("attribute_options_id") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_3e8e0bdd3cbb6e1ccf648eadef"`);
        await queryRunner.query(`DROP INDEX "IDX_1104421bc9291c15e87349085b"`);
        await queryRunner.query(`ALTER TABLE "attribute_options_id" RENAME TO "temporary_attribute_options_id"`);
        await queryRunner.query(`CREATE TABLE "attribute_options_id" ("product_id" integer NOT NULL, "attribute_options_id" integer NOT NULL, PRIMARY KEY ("product_id", "attribute_options_id"))`);
        await queryRunner.query(`INSERT INTO "attribute_options_id"("product_id", "attribute_options_id") SELECT "product_id", "attribute_options_id" FROM "temporary_attribute_options_id"`);
        await queryRunner.query(`DROP TABLE "temporary_attribute_options_id"`);
        await queryRunner.query(`CREATE INDEX "IDX_3e8e0bdd3cbb6e1ccf648eadef" ON "attribute_options_id" ("attribute_options_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_1104421bc9291c15e87349085b" ON "attribute_options_id" ("product_id") `);
        await queryRunner.query(`ALTER TABLE "category" RENAME TO "temporary_category"`);
        await queryRunner.query(`CREATE TABLE "category" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "type_id" integer)`);
        await queryRunner.query(`INSERT INTO "category"("id", "name", "description", "type_id") SELECT "id", "name", "description", "type_id" FROM "temporary_category"`);
        await queryRunner.query(`DROP TABLE "temporary_category"`);
        await queryRunner.query(`ALTER TABLE "sub_category" RENAME TO "temporary_sub_category"`);
        await queryRunner.query(`CREATE TABLE "sub_category" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "category_id" integer)`);
        await queryRunner.query(`INSERT INTO "sub_category"("id", "name", "description", "category_id") SELECT "id", "name", "description", "category_id" FROM "temporary_sub_category"`);
        await queryRunner.query(`DROP TABLE "temporary_sub_category"`);
        await queryRunner.query(`ALTER TABLE "product" RENAME TO "temporary_product"`);
        await queryRunner.query(`CREATE TABLE "product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "price" decimal(10,2) NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "image_url" varchar NOT NULL, "stock_quantity" integer NOT NULL, "deleted" boolean NOT NULL, "sub_category" integer)`);
        await queryRunner.query(`INSERT INTO "product"("id", "price", "name", "description", "image_url", "stock_quantity", "deleted", "sub_category") SELECT "id", "price", "name", "description", "image_url", "stock_quantity", "deleted", "sub_category" FROM "temporary_product"`);
        await queryRunner.query(`DROP TABLE "temporary_product"`);
        await queryRunner.query(`ALTER TABLE "attribute_options" RENAME TO "temporary_attribute_options"`);
        await queryRunner.query(`CREATE TABLE "attribute_options" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "value" varchar NOT NULL, "attribute_options" integer)`);
        await queryRunner.query(`INSERT INTO "attribute_options"("id", "value", "attribute_options") SELECT "id", "value", "attribute_options" FROM "temporary_attribute_options"`);
        await queryRunner.query(`DROP TABLE "temporary_attribute_options"`);
        await queryRunner.query(`ALTER TABLE "cart_item" RENAME TO "temporary_cart_item"`);
        await queryRunner.query(`CREATE TABLE "cart_item" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "item_quantity" integer NOT NULL, "added_on" date NOT NULL, "product_id" integer, "user_id" integer)`);
        await queryRunner.query(`INSERT INTO "cart_item"("id", "item_quantity", "added_on", "product_id", "user_id") SELECT "id", "item_quantity", "added_on", "product_id", "user_id" FROM "temporary_cart_item"`);
        await queryRunner.query(`DROP TABLE "temporary_cart_item"`);
        await queryRunner.query(`ALTER TABLE "order_item" RENAME TO "temporary_order_item"`);
        await queryRunner.query(`CREATE TABLE "order_item" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "quantity" integer NOT NULL, "price_at_purchase" decimal(10,2) NOT NULL, "product_id" integer, "order_id" integer)`);
        await queryRunner.query(`INSERT INTO "order_item"("id", "quantity", "price_at_purchase", "product_id", "order_id") SELECT "id", "quantity", "price_at_purchase", "product_id", "order_id" FROM "temporary_order_item"`);
        await queryRunner.query(`DROP TABLE "temporary_order_item"`);
        await queryRunner.query(`DROP INDEX "IDX_3e8e0bdd3cbb6e1ccf648eadef"`);
        await queryRunner.query(`DROP INDEX "IDX_1104421bc9291c15e87349085b"`);
        await queryRunner.query(`DROP TABLE "attribute_options_id"`);
        await queryRunner.query(`DROP TABLE "type"`);
        await queryRunner.query(`DROP TABLE "category"`);
        await queryRunner.query(`DROP TABLE "sub_category"`);
        await queryRunner.query(`DROP TABLE "product"`);
        await queryRunner.query(`DROP TABLE "attribute_options"`);
        await queryRunner.query(`DROP TABLE "attribute"`);
        await queryRunner.query(`DROP TABLE "cart_item"`);
        await queryRunner.query(`DROP TABLE "users"`);
        await queryRunner.query(`DROP TABLE "order"`);
        await queryRunner.query(`DROP TABLE "order_item"`);
    }

}

import { MigrationInterface, QueryRunner } from "typeorm";

export class MinorFixes1775630379421 implements MigrationInterface {
    name = 'MinorFixes1775630379421'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "temporary_product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "price" decimal(10,2) NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "image_url" varchar NOT NULL, "stock_quantity" integer NOT NULL, "deleted_at" boolean NOT NULL, "sub_category" integer, "created_at" date NOT NULL, CONSTRAINT "FK_edded6174810019eb9dbe64cb35" FOREIGN KEY ("sub_category") REFERENCES "sub_category" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_product"("id", "price", "name", "description", "image_url", "stock_quantity", "deleted_at", "sub_category", "created_at") SELECT "id", "price", "name", "description", "image_url", "stock_quantity", "deleted", "sub_category", "created_at" FROM "product"`);
        await queryRunner.query(`DROP TABLE "product"`);
        await queryRunner.query(`ALTER TABLE "temporary_product" RENAME TO "product"`);
        await queryRunner.query(`CREATE TABLE "product_attributes" ("product_id" integer NOT NULL, "attribute_option_id" integer NOT NULL, PRIMARY KEY ("product_id", "attribute_option_id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_f5a6700abd0494bae3032cf5bb" ON "product_attributes" ("product_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_387eb19fb94297330fca141a00" ON "product_attributes" ("attribute_option_id") `);
        await queryRunner.query(`CREATE TABLE "temporary_product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "price" decimal(10,2) NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "image_url" varchar NOT NULL, "stock_quantity" integer NOT NULL, "deleted_at" datetime, "sub_category" integer, "created_at" date NOT NULL DEFAULT (datetime('now')), CONSTRAINT "FK_edded6174810019eb9dbe64cb35" FOREIGN KEY ("sub_category") REFERENCES "sub_category" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "temporary_product"("id", "price", "name", "description", "image_url", "stock_quantity", "deleted_at", "sub_category", "created_at") SELECT "id", "price", "name", "description", "image_url", "stock_quantity", "deleted_at", "sub_category", "created_at" FROM "product"`);
        await queryRunner.query(`DROP TABLE "product"`);
        await queryRunner.query(`ALTER TABLE "temporary_product" RENAME TO "product"`);
        await queryRunner.query(`DROP INDEX "IDX_f5a6700abd0494bae3032cf5bb"`);
        await queryRunner.query(`DROP INDEX "IDX_387eb19fb94297330fca141a00"`);
        await queryRunner.query(`CREATE TABLE "temporary_product_attributes" ("product_id" integer NOT NULL, "attribute_option_id" integer NOT NULL, CONSTRAINT "FK_f5a6700abd0494bae3032cf5bbd" FOREIGN KEY ("product_id") REFERENCES "product" ("id") ON DELETE CASCADE ON UPDATE CASCADE, CONSTRAINT "FK_387eb19fb94297330fca141a00d" FOREIGN KEY ("attribute_option_id") REFERENCES "attribute_options" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION, PRIMARY KEY ("product_id", "attribute_option_id"))`);
        await queryRunner.query(`INSERT INTO "temporary_product_attributes"("product_id", "attribute_option_id") SELECT "product_id", "attribute_option_id" FROM "product_attributes"`);
        await queryRunner.query(`DROP TABLE "product_attributes"`);
        await queryRunner.query(`ALTER TABLE "temporary_product_attributes" RENAME TO "product_attributes"`);
        await queryRunner.query(`CREATE INDEX "IDX_f5a6700abd0494bae3032cf5bb" ON "product_attributes" ("product_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_387eb19fb94297330fca141a00" ON "product_attributes" ("attribute_option_id") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "IDX_387eb19fb94297330fca141a00"`);
        await queryRunner.query(`DROP INDEX "IDX_f5a6700abd0494bae3032cf5bb"`);
        await queryRunner.query(`ALTER TABLE "product_attributes" RENAME TO "temporary_product_attributes"`);
        await queryRunner.query(`CREATE TABLE "product_attributes" ("product_id" integer NOT NULL, "attribute_option_id" integer NOT NULL, PRIMARY KEY ("product_id", "attribute_option_id"))`);
        await queryRunner.query(`INSERT INTO "product_attributes"("product_id", "attribute_option_id") SELECT "product_id", "attribute_option_id" FROM "temporary_product_attributes"`);
        await queryRunner.query(`DROP TABLE "temporary_product_attributes"`);
        await queryRunner.query(`CREATE INDEX "IDX_387eb19fb94297330fca141a00" ON "product_attributes" ("attribute_option_id") `);
        await queryRunner.query(`CREATE INDEX "IDX_f5a6700abd0494bae3032cf5bb" ON "product_attributes" ("product_id") `);
        await queryRunner.query(`ALTER TABLE "product" RENAME TO "temporary_product"`);
        await queryRunner.query(`CREATE TABLE "product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "price" decimal(10,2) NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "image_url" varchar NOT NULL, "stock_quantity" integer NOT NULL, "deleted_at" boolean NOT NULL, "sub_category" integer, "created_at" date NOT NULL, CONSTRAINT "FK_edded6174810019eb9dbe64cb35" FOREIGN KEY ("sub_category") REFERENCES "sub_category" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "product"("id", "price", "name", "description", "image_url", "stock_quantity", "deleted_at", "sub_category", "created_at") SELECT "id", "price", "name", "description", "image_url", "stock_quantity", "deleted_at", "sub_category", "created_at" FROM "temporary_product"`);
        await queryRunner.query(`DROP TABLE "temporary_product"`);
        await queryRunner.query(`DROP INDEX "IDX_387eb19fb94297330fca141a00"`);
        await queryRunner.query(`DROP INDEX "IDX_f5a6700abd0494bae3032cf5bb"`);
        await queryRunner.query(`DROP TABLE "product_attributes"`);
        await queryRunner.query(`ALTER TABLE "product" RENAME TO "temporary_product"`);
        await queryRunner.query(`CREATE TABLE "product" ("id" integer PRIMARY KEY AUTOINCREMENT NOT NULL, "price" decimal(10,2) NOT NULL, "name" varchar NOT NULL, "description" varchar NOT NULL, "image_url" varchar NOT NULL, "stock_quantity" integer NOT NULL, "deleted" boolean NOT NULL, "sub_category" integer, "created_at" date NOT NULL, CONSTRAINT "FK_edded6174810019eb9dbe64cb35" FOREIGN KEY ("sub_category") REFERENCES "sub_category" ("id") ON DELETE NO ACTION ON UPDATE NO ACTION)`);
        await queryRunner.query(`INSERT INTO "product"("id", "price", "name", "description", "image_url", "stock_quantity", "deleted", "sub_category", "created_at") SELECT "id", "price", "name", "description", "image_url", "stock_quantity", "deleted_at", "sub_category", "created_at" FROM "temporary_product"`);
        await queryRunner.query(`DROP TABLE "temporary_product"`);
    }

}
